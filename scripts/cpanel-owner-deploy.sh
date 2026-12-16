#!/usr/bin/env bash
set -euo pipefail
umask 077

state="$HOME/.ayar-deploy/production"
[[ -f "$state/manual-enabled" ]]
exec 8>"$state/owner-deploy.lock"
flock -n 8 || exit 0

status="$state/owner-deploy.status"
write_status() {
  local temporary
  temporary=$(mktemp "$state/owner-deploy.XXXXXX")
  printf '%s\n' "$1" > "$temporary"
  mv -fT -- "$temporary" "$status"
}

write_status running
if /bin/bash "$state/cpanel-production.sh" deploy > "$state/owner-deploy.log" 2>&1; then
  write_status complete
else
  write_status failed
  exit 1
fi
