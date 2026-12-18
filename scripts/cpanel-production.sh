#!/usr/bin/env bash
# Production deploy entry point on the cPanel host.
#   deploy [archive]  verify the latest GitHub release, snapshot data, switch, health-check
#   rollback  switch back to the release recorded in "$state/previous"
set -euo pipefail
umask 077

repo=TheMahza/ayar-studio
app="$HOME/apps/ayar-production"
state="$HOME/.ayar-deploy/production"
node="/opt/alt/alt-nodejs22/root/usr/bin/node"
url=https://ayarst.ir
mode=${1:-deploy}
local_archive=${2:-}

[[ "$mode" == deploy || "$mode" == rollback ]] || exit 2
if [[ -n "$local_archive" ]]; then
  [[ "$mode" == deploy && -f "$local_archive" && -r "$local_archive" ]] || exit 2
fi
[[ -x "$node" && -d "$app" && -f "$app/server.js" ]] || {
  echo 'The Production startup wrapper has not been installed.' >&2
  exit 1
}
mkdir -p "$state/releases" "$state/failed" "$app/tmp"
# Passenger watches this directory for restart.txt and must be able to enter it.
chmod 755 "$app/tmp"
if [[ "$mode" == deploy && -f "$state/paused" ]]; then exit 0; fi
exec 9>"$state/lock"
flock -n 9 || exit 0

http() {
  curl --proto '=https' --proto-redir '=https' --fail --silent --show-error \
    --location --connect-timeout 8 --max-time 120 "$@"
}

download_archive() {
  local destination=$1 digest=$2 size=$3 browser_url=$4 api_url=$5
  if [[ -n "$local_archive" ]]; then
    [[ "$(stat -c '%s' -- "$local_archive")" == "$size" ]] || return 1
    cp -- "$local_archive" "$destination"
  elif ! (http --max-time 40 --max-filesize "$size" -o "$destination" "$browser_url" &&
      [[ "$(stat -c '%s' -- "$destination")" == "$size" ]] &&
      printf '%s  %s\n' "$digest" "$destination" | sha256sum --status -c); then
    echo 'Retrying the GitHub release asset through the REST API.' >&2
    http --max-time 45 --retry 1 --retry-delay 2 --retry-max-time 55 \
      --max-filesize "$size" -H 'Accept: application/octet-stream' -o "$destination" "$api_url" || return 1
  fi
  if [[ "$(stat -c '%s' -- "$destination")" != "$size" ]] ||
      ! printf '%s  %s\n' "$digest" "$destination" | sha256sum --status -c; then
    echo 'Release archive size or SHA-256 did not match GitHub metadata.' >&2
    return 1
  fi
}

switch_release() {
  local target=$1 temporary
  if [[ "$target" == legacy ]]; then
    if [[ -L "$state/current" ]]; then
      mv -T -- "$state/current" "$state/disabled-$(date +%s)-$$"
    fi
  else
    [[ "$target" =~ ^[0-9a-f]{40}$ && -f "$state/releases/$target/server.js" ]]
    temporary=$(mktemp -d "$state/link.XXXXXX")
    ln -s "$state/releases/$target" "$temporary/current"
    mv -Tf -- "$temporary/current" "$state/current"
    rmdir "$temporary"
  fi
  touch "$app/tmp/restart.txt"
}

healthy() {
  local target=$1 attempt received separator
  for attempt in {1..8}; do
    separator="$(date +%s)-$$-$attempt"
    received=$(http --max-time 8 -H 'Cache-Control: no-cache' \
      "$url/release-id.txt?check=$separator" 2>/dev/null) || received=
    if [[ "$received" == "$target" ]] &&
      http --max-time 8 -o /dev/null "$url/?check=$separator" &&
      http --max-time 8 -o /dev/null "$url/uploads/logo-mark.png?check=$separator"; then
      return 0
    fi
    sleep 3
  done
  return 1
}

active=legacy
if [[ -L "$state/current" ]]; then
  active=$(basename "$(readlink "$state/current")")
  [[ "$active" =~ ^[0-9a-f]{40}$ ]]
fi

# If interrupted during activation, restore the last committed deployment.
if [[ -f "$state/pending" ]]; then
  read -r previous failed < "$state/pending"
  [[ "$failed" =~ ^[0-9a-f]{40}$ ]]
  switch_release "$previous"
  touch "$state/failed/$failed"
  mv -f "$state/pending" "$state/recovered"
  active=$previous
  if [[ "$active" != legacy ]]; then healthy "$active"; fi
fi

if [[ "$mode" == rollback ]]; then
  [[ -f "$state/previous" && "$active" != legacy ]] || {
    echo 'No earlier release is recorded.' >&2
    exit 1
  }
  previous=$(<"$state/previous")
  [[ "$previous" =~ ^[0-9a-f]{40}$ && "$previous" != "$active" ]] || exit 1
  printf '%s %s\n' "$active" "$previous" > "$state/pending"
  switch_release "$previous"
  if healthy "$previous"; then
    touch "$state/failed/$active"
    mv -f "$state/pending" "$state/rollback"
    printf 'Rolled back to %s\n' "$previous"
    exit 0
  fi
  switch_release "$active"
  mv -f "$state/pending" "$state/recovered"
  healthy "$active"
  echo 'Rollback target failed health checks.' >&2
  exit 1
fi

work=$(mktemp -d "$state/download.XXXXXX")
trap 'rm -rf -- "$work"' EXIT

api="https://api.github.com/repos/$repo"
http --max-time 18 --retry 2 --retry-delay 2 --retry-max-time 40 \
  -H 'Accept: application/vnd.github+json' -o "$work/release.json" "$api/releases/latest"
"$node" - "$work/release.json" "$repo" > "$work/asset" <<'JS'
const fs = require("node:fs");
const [file, repository] = process.argv.slice(2);
const release = JSON.parse(fs.readFileSync(file, "utf8"));
const sha = /^ayar-([0-9a-f]{40})$/.exec(release.tag_name)?.[1];
const asset = release.assets?.find(entry => entry.name === "ayar-linux-x64.tar.gz");
if (!sha || release.draft || release.prerelease || release.target_commitish !== sha ||
    asset?.state !== "uploaded" || !/^sha256:[0-9a-f]{64}$/.test(asset.digest) ||
    !Number.isSafeInteger(asset.size) || asset.size < 1 || asset.size > 157286400 ||
    !Number.isSafeInteger(asset.id) || asset.id < 1) {
  throw new Error("Latest release is missing a valid AYAR build asset");
}
const url = `https://github.com/${repository}/releases/download/${release.tag_name}/${asset.name}`;
const apiUrl = `https://api.github.com/repos/${repository}/releases/assets/${asset.id}`;
if (asset.browser_download_url !== url || asset.url !== apiUrl) {
  throw new Error("Unexpected release asset URL");
}
console.log(`${sha} ${asset.digest.slice(7)} ${asset.size} ${url} ${apiUrl}`);
JS
read -r sha digest size asset api_asset < "$work/asset"
if [[ "$sha" == "$active" ]]; then
  printf 'Production is already on %s\n' "$sha"
  exit 0
fi
if [[ -f "$state/failed/$sha" ]]; then
  printf 'Release %s failed a previous production health check.\n' "$sha" >&2
  exit 1
fi

destination="$state/releases/$sha"
if [[ ! -d "$destination" ]]; then
  download_archive "$work/archive.tar.gz" "$digest" "$size" "$asset" "$api_asset"
  tar -tvzf "$work/archive.tar.gz" > "$work/entries"
  if grep -qE '^[^-d]' "$work/entries"; then
    echo 'Release archive contains an unexpected file type.' >&2
    exit 1
  fi
  mkdir "$work/payload"
  tar -xzf "$work/archive.tar.gz" --no-same-owner --no-same-permissions -C "$work/payload"
  test -s "$work/payload/server.js"
  test -s "$work/payload/.next/BUILD_ID"
  [[ "$(<"$work/payload/public/release-id.txt")" == "$sha" ]]
  mv -T -- "$work/payload" "$destination"
fi

# The site's own data is snapshotted before every switch; a failed snapshot stops the release.
[[ -x "$state/backup-production.sh" ]] || {
  echo 'backup-production.sh is missing; refusing to switch without a data snapshot.' >&2
  exit 1
}
"$state/backup-production.sh" data "pre-${sha:0:12}"

printf '%s %s\n' "$active" "$sha" > "$work/pending"
mv -T -- "$work/pending" "$state/pending"
switch_release "$sha"
if healthy "$sha"; then
  printf '%s\n' "$active" > "$work/previous"
  mv -T -- "$work/previous" "$state/previous"
  mv -f "$state/pending" "$state/deployed"
  printf 'Published Production release %s\n' "$sha"
  exit 0
fi

switch_release "$active"
touch "$state/failed/$sha"
mv -f "$state/pending" "$state/recovered"
if [[ "$active" != legacy ]]; then healthy "$active"; fi
echo "Production health checks failed for $sha. Restored $active." >&2
exit 1
