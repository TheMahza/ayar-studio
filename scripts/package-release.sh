#!/usr/bin/env bash
set -euo pipefail

[[ "${GITHUB_SHA:-}" =~ ^[0-9a-f]{40}$ ]]
test -s .next/BUILD_ID
test -s .next/standalone/server.js

work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
payload="$work/payload"
mkdir -p "$payload" release
cp -a .next/standalone/. "$payload/"
cp -a .next/static "$payload/.next/static"
cp -a public "$payload/public"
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
    const image = await fetch(root + "/uploads/logo-mark.png");
    assert.equal(image.status, 200);
    assert.match(image.headers.get("content-type") ?? "", /^image\//);
    assert((await image.arrayBuffer()).byteLength > 64);
JS
SH
