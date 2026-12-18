#!/usr/bin/env bash
set -euo pipefail

[[ "${GITHUB_SHA:-}" =~ ^[0-9a-f]{40}$ ]]
test -s .next/BUILD_ID
test -s .next/standalone/server.js

work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
bash -n scripts/cpanel-production.sh

# Exercise the detached wrapper in a disposable host directory.
fixture="$work/host"
fixture_state="$fixture/.ayar-deploy/production"
mkdir -p "$fixture_state"
touch "$fixture_state/manual-enabled"
printf '[[ "$1" == deploy ]]\n' > "$fixture_state/cpanel-production.sh"
HOME="$fixture" bash scripts/cpanel-owner-deploy.sh
test "$(<"$fixture_state/owner-deploy.status")" = complete
printf 'exit 1\n' > "$fixture_state/cpanel-production.sh"
if HOME="$fixture" bash scripts/cpanel-owner-deploy.sh; then
  echo 'Manual deployment wrapper did not report a failed deployment.' >&2
  exit 1
fi
test "$(<"$fixture_state/owner-deploy.status")" = failed

payload="$work/payload"
mkdir -p "$payload" release
cp -a .next/standalone/. "$payload/"
cp -a .next/static "$payload/.next/static"
cp -a public "$payload/public"
install -D -m 755 scripts/cpanel-owner-deploy.sh "$payload/scripts/cpanel-owner-deploy.sh"
printf '%s\n' "$GITHUB_SHA" > "$payload/public/release-id.txt"

if [[ -n $(find "$payload" -type l -print -quit) ]]; then
  echo 'Standalone bundle unexpectedly contains a symlink.' >&2
  exit 1
fi

archive=release/ayar-linux-x64.tar.gz
tar --exclude='./public/ayar-live.zip' --exclude='.env' --exclude='.env.*' --exclude='.git' --exclude='*.log' \
  -C "$payload" -czf "$archive" .

mkdir "$work/smoke"
tar -xzf "$archive" -C "$work/smoke"

# Rocky Linux 8 has the same glibc baseline as the cPanel host.
node_dir=$(dirname "$(command -v node)")
docker run --rm --init -i \
  -v "$work/smoke:/app" -v "$node_dir:/node-bin:ro" \
  -w /app -e HOSTNAME=127.0.0.1 -e PORT=3097 -e NODE_ENV=production \
  -e "EXPECTED_COMMIT=$GITHUB_SHA" rockylinux:8 /bin/bash -eu -s <<'SH'
    /node-bin/node server.js &
    /node-bin/node --input-type=module <<'JS'
    import assert from "node:assert/strict";
    const root = "http://127.0.0.1:3097";
    let response;
    for (let attempt = 0; attempt < 30; attempt++) {
      try {
        response = await fetch(root + "/release-id.txt", { signal: AbortSignal.timeout(2000) });
        if (response.ok) break;
      } catch {}
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    assert(response?.ok, "The extracted server did not start");
    assert.equal((await response.text()).trim(), process.env.EXPECTED_COMMIT);
    for (const path of ["/", "/owner","/portfolio","/blog","/services/video-editing/music-video","/order"]) {
      const page = await fetch(root + path);
      assert.equal(page.status, 200);
      assert.match(await page.text(), /استودیو عیار/);
    }
    assert.equal((await fetch(root+"/admin/studio.php",{redirect:"manual"})).status,404);
    assert.equal((await fetch(root+"/api/owner?do=login",{method:"POST",body:"test"})).status,403);
    for (const method of ["GET", "POST"]) {
      const deploy = await fetch(root + "/api/owner/deploy", {
        method,
        headers: { Origin: root, "X-AYAR-Owner": "1" },
      });
      assert.equal(deploy.status, 403);
    }
    const image = await fetch(root + "/uploads/logo-mark.png");
    assert.equal(image.status, 200);
    assert.match(image.headers.get("content-type") ?? "", /^image\//);
    assert((await image.arrayBuffer()).byteLength > 64);
JS
SH
