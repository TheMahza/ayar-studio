#!/usr/bin/env node
/**
 * fetch-assets.mjs — رسانه‌های باینری را در ابتدای build می‌سازد
 *
 * منبع: assets.manifest.json — برای هر فایل چند URL کاندید (هاست فعلی سایت).
 * اگر فایل از قبل در مسیر مقصد موجود باشد دانلود نمی‌شود؛ پس برای همیشگی‌کردن
 * رسانه‌ها کافی است فایل واقعی را در مسیر مقصد commit کنید.
 * اگر همه‌ی URLها شکست بخورند فقط هشدار چاپ می‌شود و build ادامه می‌یابد
 * (سایت بدون آن فایل هم کار می‌کند: فونت جایگزین سیستم، تصویر OG ساده و…).
 */
import { existsSync, readFileSync, readdirSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(root, "assets.manifest.json");
const bundleDir = join(root, "bundle");
const TIMEOUT = 25_000;

let files = [];
try {
  files = JSON.parse(readFileSync(manifestPath, "utf8")).files ?? [];
} catch {
  console.warn("[assets] manifest پیدا نشد — رد شد");
}

const exists = (p) => {
  try {
    return existsSync(p) && readFileSync(p).length > 0;
  } catch {
    return false;
  }
};

/* ── ۰) بازکردن bundle — فایل‌های بزرگ منبع به‌صورت gzip+base64 (خود مخزن متن می‌ماند سبک) ── */
try {
  const { gunzipSync } = await import("node:zlib");
  for (const f of readdirSync(bundleDir)) {
    if (!f.endsWith(".gz.b64")) continue;
    const rel = f.slice(0, -7).replaceAll("__", "/");
    const dest = join(root, rel);
    if (exists(dest)) continue;
    const b64 = readFileSync(join(bundleDir, f), "utf8").replace(/\s+/g, "");
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, gunzipSync(Buffer.from(b64, "base64")));
    console.log(`[assets] bundle: ${rel} باز شد`);
  }
} catch (e) {
  console.warn("[assets] bundle نادیده گرفته شد:", e?.message ?? e);
}

let ok = 0;
let skipped = 0;
const failed = [];

for (const f of files) {
  const dest = join(root, f.dest);
  if (exists(dest)) {
    skipped += 1;
    continue;
  }
  mkdirSync(dirname(dest), { recursive: true });

  /* ۱) کپی محلی از public/images یا public/fonts (اگر موجود باشد — بدون شبکه) */
  const base = f.dest.split("/").pop();
  const local =
    [join(root, "public", "images", base), join(root, "public", "fonts", base)].find(exists) ??
    null;
  if (local) {
    writeFileSync(dest, readFileSync(local));
    ok += 1;
    continue;
  }

  /* ۲) دانلود از URLهای کاندید */
  let done = false;
  for (const url of f.urls ?? []) {
    try {
      const res = await fetch(url, {
        signal: AbortSignal.timeout(TIMEOUT),
        redirect: "follow",
      });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 64) continue; /* پاسخ خیلی کوچک = فایل معتبر نیست */
      writeFileSync(dest, buf);
      ok += 1;
      done = true;
      break;
    } catch {
      /* URL بعدی */
    }
  }
  if (!done) failed.push(f.dest);
}

console.log(
  `[assets] ${ok} فایل دانلود شد، ${skipped} موجود بود` +
    (failed.length ? `، ${failed.length} ناموفق: ${failed.join("، ")}` : ""),
);
