#!/usr/bin/env bash
# Recoverable backup of the production site's own data.
#   data [label]  fast snapshot of the app database, data files, settings and cron;
#                 the deploy script takes one before every release switch
#   full          the data snapshot plus media (uploads), MySQL dumps of the
#                 previous PHP site and the public_html files changed since the
#                 last full site archive
set -euo pipefail
shopt -s nullglob
umask 077

state="$HOME/.ayar-deploy/production"
root="$HOME/public_html"
data="${AYAR_DATA_DIR:-$HOME/.ayar-production}"
legacy="$state/private/config.php"
[[ -f "$legacy" ]] || legacy="$root/api/config.php"   # holds the MySQL credentials of the previous PHP site
databases=(ayarstir_ayarst ayarstir_terminal)
keep_data=10
mode=${1:-data}
label=${2:-}
stamp=$(date -u +%Y%m%dT%H%M%SZ)
defaults=

[[ "$mode" == data || "$mode" == full ]] || exit 2
[[ -d "$state" && -d "$root" ]] || { echo 'Run this on the production host.' >&2; exit 1; }
dest=

# An interrupted backup leaves nothing half-written behind.
finish_on_exit() {
  local status=$?
  if [[ -n "$defaults" ]]; then rm -f -- "$defaults"; fi
  if [[ $status -ne 0 && -d "$dest" && ! -f "$dest/VERIFIED" ]]; then
    rm -rf -- "$dest"
    echo "Incomplete backup $dest was removed." >&2
  fi
}
trap finish_on_exit EXIT

dest="$state/backups/$stamp-$mode${label:+-$label}"
mkdir -p "$state/backups"
mkdir "$dest"

settings_snapshot() {
  mkdir "$dest/settings"
  cp -p "$root/.htaccess" "$dest/settings/htaccess.live"
  cp -p "$HOME/apps/ayar-production/server.js" "$dest/settings/production-server.js"
  local file
  for file in cpanel-production.sh backup-production.sh restore-legacy.sh backup-path; do
    [[ -f "$state/$file" ]] && cp -p "$state/$file" "$dest/settings/$file"
  done
  crontab -l > "$dest/settings/crontab.txt" 2>/dev/null || true
  readlink "$state/current" > "$dest/settings/current-release.txt" 2>/dev/null || true
}

app_data_snapshot() {
  # The backup API gives a consistent copy while the app is running.
  [[ -f "$data/studio.db" ]] && sqlite3 "$data/studio.db" ".backup '$dest/studio.db'"
  if [[ -d "$data" ]]; then
    tar -C "$data" --exclude='studio.db' --exclude='studio.db-wal' --exclude='studio.db-shm' \
      -czf "$dest/data-files.tar.gz" .
  fi
}

mysql_dump() {
  local db dumper
  mkdir "$dest/mysql"
  # The dump tool reads only our option file; the server-wide client settings
  # are not readable from the account.
  dumper=$(command -v mariadb-dump || command -v mysqldump) || true
  [[ -n "$dumper" ]] || { echo 'No MySQL dump tool was found.' >&2; return 1; }
  defaults=$(mktemp "$state/.mysql.XXXXXX")
  # The credentials stay on the host: PHP writes them into a private option file
  # for mysqldump, which is removed when this script exits.
  php -- "$legacy" "$defaults" <<'PHP'
<?php
[$config, $target] = [$argv[1], $argv[2]];
$source = @file_get_contents($config);
if ($source === false || !preg_match_all('/^\s*\$(host|db|user|pass)\s*=\s*([\'"])(.*)\2\s*;/m', $source, $matches, PREG_SET_ORDER)) {
  fwrite(STDERR, "The legacy database settings could not be read.\n");
  exit(1);
}
$values = [];
foreach ($matches as $match) {
  $values[$match[1]] = $match[3];
}
if (!isset($values['host'], $values['user'], $values['pass'])) {
  fwrite(STDERR, "The legacy database settings are incomplete.\n");
  exit(1);
}
$quote = static fn ($value) => '"' . addcslashes($value, "\r\n\"\\") . '"';
$ini = "[client]\nhost=" . $quote($values['host']) . "\nuser=" . $quote($values['user']) .
  "\npassword=" . $quote($values['pass']) . "\n";
if (file_put_contents($target, $ini) === false) {
  exit(1);
}
chmod($target, 0600);
PHP
  for db in "${databases[@]}"; do
    "$dumper" --defaults-file="$defaults" --single-transaction --quick "$db" \
      | gzip > "$dest/mysql/$db.sql.gz"
  done
  rm -f -- "$defaults"
  defaults=
}

full_extras() {
  local marker reference=
  tar -C "$root" -czf "$dest/uploads.tar.gz" uploads
  # Files changed from now on belong to the next archive.
  touch "$dest/STAMP"
  base=
  # bash 4 reads the file only when the redirection is the whole substitution.
  [[ -r "$state/backup-path" ]] && base=$(<"$state/backup-path")
  [[ -n "$base" && -f "$base/public_html.tar" ]] && reference="$base/public_html.tar"
  for marker in "$state"/backups/*-full*/STAMP; do
    [[ "$marker" -ef "$dest/STAMP" ]] && continue
    [[ -z "$reference" || "$marker" -nt "$reference" ]] && reference=$marker
  done
  if [[ -n "$reference" ]]; then
    find "$root" \( -type f -o -type l \) -newer "$reference" -not -path "$root/uploads/*" \
      -printf '%P\0' > "$dest/.changed"
    tar -C "$root" --null --no-recursion -T "$dest/.changed" -czf "$dest/site-changed.tar.gz"
    tr '\0' '\n' < "$dest/.changed" > "$dest/site-changed.list"
    rm -f "$dest/.changed"
    printf '%s\n' "$reference" > "$dest/site-changed.since"
  fi
  mysql_dump
}

manifest() {
  cat > "$dest/MANIFEST.txt" <<EOF
AYAR production backup
Mode      : $mode
Started   : $stamp (UTC)
Location  : $dest
Live site : https://ayarst.ir
App data  : $data

Restore
  studio.db             consistent SQLite copy; put it back in $data
  data-files.tar.gz     tar -xzf data-files.tar.gz -C $data
  mysql/*.sql.gz        gunzip -c mysql/<database>.sql.gz | mariadb --defaults-file=<client.cnf> <database>
                        (the server-wide client settings are not readable from the account)
  uploads.tar.gz        tar -xzf uploads.tar.gz -C $root
  site-changed.tar.gz   public_html files changed since the archive named in
                        site-changed.since; extract on top of it:
                        tar -xzf site-changed.tar.gz -C $root
  settings/             live .htaccess, crontab, the Passenger startup file and the
                        deploy scripts; compare with the live files before copying back
EOF
}

verify() {
  local archive
  (cd "$dest" && find . -type f ! -name SHA256SUMS -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS)
  (cd "$dest" && sha256sum --quiet -c SHA256SUMS)
  for archive in "$dest"/*.tar.gz "$dest"/mysql/*.sql.gz; do gzip -t "$archive"; done
  date -u +%Y%m%dT%H%M%SZ > "$dest/VERIFIED"
  printf 'Backup written to %s (%s)\n' "$dest" "$(du -sh "$dest" | cut -f1)"
}

# A manual full backup waits for a deploy that may be running; a data snapshot
# is normally taken by the deploy itself, which already holds the lock.
if [[ "$mode" == full ]]; then
  exec 8>"$state/lock"
  flock -w 30 8
fi

settings_snapshot
app_data_snapshot
if [[ "$mode" == full ]]; then
  full_extras
else
  # Only the newest data snapshots are kept; they are sorted by their time stamp.
  snapshots=("$state"/backups/*-data-*)
  if (( ${#snapshots[@]} > keep_data )); then
    remove=$(( ${#snapshots[@]} - keep_data ))
    for old in "${snapshots[@]:0:remove}"; do rm -rf -- "$old"; done
  fi
fi
manifest
verify
