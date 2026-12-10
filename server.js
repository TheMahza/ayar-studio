/* eslint-disable @typescript-eslint/no-require-imports */
/**
 * server.js — اجرای اپ Next.js بدون داکر (cPanel Passenger / Setup Node.js App)
 *
 * برای دیپلوی روی «Setup Node.js App» کلاسیک cPanel:
 *   Application root: پوشه‌ی پروژه (بعد از git clone)
 *   Application startup file: server.js
 *   Application mode: Production
 *
 * قبل از استارت، یک بار در ترمینال همان پوشه:
 *   npm install && npm run build
 *
 * پورت از متغیر محیط PORT خوانده می‌شود (Passenger خودش تنظیم می‌کند)؛
 * اگر تنظیم نشده بود 3000 استفاده می‌شود.
 */
const { createServer } = require("http");
const next = require("next");

const port = Number(process.env.PORT) || 3000;
const hostname = process.env.HOSTNAME || "0.0.0.0";

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((req, res) => handle(req, res)).listen(port, hostname, () => {
      console.log(`استودیو عیار روی پورت ${port} بالا آمد`);
    });
  })
  .catch((err) => {
    console.error("خطا در راه‌اندازی سرور:", err);
    process.exit(1);
  });
