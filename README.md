# استودیو عیار | Ayar Studio

وب‌سایت رسمی **استودیو عیار** — «خلق تصویر ماندگار».
ساخته‌شده با **Next.js 16 (App Router) + TypeScript + Tailwind CSS 4** — فول‌RTL، فارسی، موبایل‌فرست.

---

## ✨ امکانات

- هیروی سینمایی (کانواس ذرات، پارالاکس، تایپ‌رایتر) + اینتروی لوگو
- شوکیس تمام‌عرض نماهنگ‌ها با پخش مستقیم ویدیو و فریم‌های فیلمی
- صفحه‌ی نمونه‌کارها + گالری با جستجو، فیلتر دسته‌بندی و گرید میسونری
- دسته‌بندی‌ها، آمار، نظرات مشتریان، سوالات متداول، ثبت سفارش
- **لایه‌ی سازگاری با آپلودی‌ها** — خواندن مستقیم رسانه‌ها از پوشه‌ی آپلود هاست شما

## 🗂 ساختار پروژه

```
src/
  app/            صفحات (App Router) + API
    api/uploads/  ← لایه‌ی خواندن آپلودی‌ها (مهم!)
  components/ayar/  کامپوننت‌های سایت
  data/ayar.ts    داده‌ی نمونه‌کارها
  lib/            ابزارها (utils)
public/           assets استاتیک + uploads
bundle/           نسخه‌ی فشرده‌ی globals.css (در build بازسازی می‌شود)
```

---

## 📦 اجرای سریع (لوکال)

```bash
git clone https://github.com/TheMahza/ayar-studio.git
cd ayar-studio
npm install            # یا: bun install
npm run assets          # رسانه‌ها و فونت‌ها را آماده می‌کند (اینترنت فقط بار اول)
npm run dev             # http://localhost:3000
```

> فایل‌های باینری (پوسترها، لوگو، فونت‌ها) داخل مخزن نیستند؛ اسکریپت `scripts/fetch-assets.mjs` طبق `assets.manifest.json` آن‌ها را از هاست فعلی سایت (`ayarst.ir`) دانلود و سر جایشان می‌گذارد. اگر فایل از قبل موجود باشد رد می‌شود. `globals.css` فشرده‌شده داخل `bundle/` همیشه و بدون اینترنت بازسازی می‌شود. فاوآیکون (`src/app/icon.svg`) داخل مخزن است و همیشه کار می‌کند.
> فایل قفل وابستگی‌ها: `package-lock.json` (برای `npm install` — نسخه‌ها دقیقاً مطابق نسخه‌ی تست‌شده).

---

## 🖼 سازگاری با آپلودی‌ها (مهم)

تمام URLهای رسانه در سایت به شکل `/uploads/...` هستند و توسط
`src/app/api/uploads/[...path]/route.ts` با این **اولویت** سرو می‌شوند:

1. **`UPLOADS_DIR`** — پوشه‌ی آپلودی‌های موجود روی هاست شما (مثلاً پوشه‌ی `uploads` پروژه‌ی فعلی/سایت قبلی)
2. **`public/uploads`** — پوشه‌ی آپلود داخل خود پروژه
3. **`public/images`** — نسخه‌ی همراه پروژه (fallback)

### حالت ۱ — خواندن مستقیم از آپلودی‌های هاست (پیشنهادی)

اگر روی هاست شما پروژه‌ی فعلی (PHP/قبلی) با پوشه‌ی آپلودی‌هایش وجود دارد، فقط کافی است در `.env`:

```env
UPLOADS_DIR="/home/USER/public_html/uploads"
```

را تنظیم کنید. بدون کپی کردن هیچ فایلی، همین پروژه رسانه‌ها را از همان پوشه می‌خواند و لحاظ می‌کند.
فایل‌هایی که انتظار دارد (نام‌ها همان نام‌های فعلی سایت است):

```
logo-horizontal.png   logo-mark.png   portrait-editor.png
poster-shabgard.png   poster-tulu.png poster-mah.png
poster-ayineh.png     poster-folad.png  poster-khaneh.png
icon-aparat.png       icon-eitaa.png   icon-instagram.png
```

### حالت ۲ — همراه خود پروژه (پیش‌فرض)

رسانه‌های بالا در ابتدای build از هاست فعلی سایت دانلود و داخل `public/uploads/` گذاشته می‌شوند (`assets.manifest.json`) — نیازی به کپی دستی نیست.

### فونت‌ها و فاوآیکون

- فونت‌های `Ayandeh-*.woff2` و `Ayandeh-Black.ttf` هم در همان build از هاست فعلی دانلود می‌شوند (اگر در دسترس نبودند، فونت سیستم جایگزین می‌شود و سایت همچنان کار می‌کند).
- فاوآیکون `src/app/icon.svg` داخل مخزن است.

---

## 🚀 دیپلوی روی هاست (از همین مخزن گیت‌هاب)

### مسیر انتشار اصلی — GitHub Actions → Release → هاست

محیط انتشار سایت `ayarst.ir` است و انتشار آن به Stage وابسته نیست.

- **Pull Request به `main`:** فقط build، بررسی TypeScript، بررسی اسکریپت‌های انتشار و smoke-test اجرا می‌شود؛ چیزی منتشر نمی‌شود.
- **Merge به `main`:** همان آزمون‌ها و سپس بستهٔ `ayar-linux-x64.tar.gz` به‌عنوان Release منتشر می‌شود.
- **روی هاست:** اسکریپت `scripts/cpanel-production.sh deploy` آخرین Release را با SHA-256 می‌سنجد، با `backup-production.sh data` از داده‌های سایت snapshot می‌گیرد، نسخه را فعال می‌کند و سلامت را بررسی می‌کند. اگر سلامت تأیید نشود نسخهٔ قبلی برمی‌گردد.
- **انتشار دستی:** در `/owner` وارد بخش «انتشار سایت» شوید و «به‌روزرسانی سایت» را بزنید. نتیجه و شناسهٔ نسخهٔ فعال در پنل نمایش داده می‌شود. گزارش اختصاصی اجرای دستی در `~/.ayar-deploy/production/owner-deploy.log` است.
- **قطع دانلود روی هاست:** اسکریپت مسیر جایگزین رسمی GitHub را امتحان می‌کند. اگر بسته از قبل در پوشه‌ای خصوصی روی هاست قرار گرفته، از `cpanel-production.sh deploy /absolute/path/to/ayar-linux-x64.tar.gz` استفاده کنید. فایل با اندازه و SHA-256 آخرین Release تطبیق داده می‌شود.

| فایل مخزن | محل نصب روی هاست |
|---|---|
| `scripts/cpanel-production.sh` | `~/.ayar-deploy/production/cpanel-production.sh` |
| `scripts/backup-production.sh` | `~/.ayar-deploy/production/backup-production.sh` |
| `scripts/cpanel-production-start.cjs` | `~/apps/ayar-production/server.js` (فایل راه‌اندازی Passenger) |

```cron
*/5 * * * * (umask 077; /bin/bash /home/ayarstir/.ayar-deploy/production/cpanel-production.sh deploy; rc=$?; echo "$(date -Is) production-cron status=$rc") >> /home/ayarstir/.ayar-deploy/production/cron.log 2>&1
```

**جابه‌جایی از کرون به انتشار دستی**

1. پس از تأیید بکاپ و استقرار نسخهٔ دارای دکمه، فایل خصوصی `manual-enabled` را در `~/.ayar-deploy/production/` بسازید.
2. دکمهٔ پنل را وقتی نسخهٔ دیگری در انتظار انتشار نیست آزمایش کنید. پایان کار و شناسهٔ نسخهٔ گزارش‌شده در پنل را با `/release-id.txt` مقایسه کنید.
3. دستور زمان‌بندی را برای بازگشت ثبت کنید و فقط ورودی cron انتشار عیار را بردارید. GitHub Actions همچنان بستهٔ تست‌شده را در GitHub Releases آماده می‌کند و هاست با دکمهٔ پنل آن را دریافت می‌کند.

**بکاپ و بازگشت**

- هر بار قبل از سوییچ، یک snapshot سریع از دیتابیس، فایل‌های داده، `.htaccess` و کرون در `~/.ayar-deploy/production/backups/` گرفته می‌شود.
- `backup-production.sh full` بکاپ کامل‌تر و قابل بازیابی می‌گیرد: رسانه‌های `uploads`، dump دیتابیس‌های MySQL سایت قبلی، فایل‌های تغییرکرده و تنظیمات. راهنمای بازیابی داخل همان پوشه (`MANIFEST.txt`) است.
- `cpanel-production.sh rollback` به نسخهٔ قبلی برمی‌گردد. نسخهٔ زنده در `https://ayarst.ir/release-id.txt` دیده می‌شود.

### راه سریع — پنل‌های گیت/هاست

فقط URL مخزن را در فرم پنل هاست بگذارید؛ Node.js ≥ 20،
**Build command:** `npm run build` — **Start command:** `npm start` (یا پیش‌فرض‌های `next build`/`next start`).
رسانه‌ها در ابتدای همان build خودکار دانلود می‌شوند و نیازی به `.env` یا تنظیم خاص نیست.

### راه سریع — Vercel

مخزن را در Vercel از بخش «Import Git Repository» فقط با URL مخزن بدهید؛ همین!

### راه کامل — هاست اختصاصی/cPanel

#### ۱) دریافت و نصب

```bash
cd ~/apps            # مسیر دلخواه روی هاست (خارج از public_html)
git pull             # یا: git clone https://github.com/TheMahza/ayar-studio.git
npm install
cp .env.example .env        # اختیاری: DATABASE_URL و UPLOADS_DIR
npm run db:push       # اختیاری — فقط برای فرم تماس/دیتابیس
```

#### ۲) فایل‌های باینری — نیازی به کار دستی نیست

- رسانه‌ها و فونت‌ها در ابتدای build خودکار دانلود می‌شوند (`assets.manifest.json`).
- `globals.css` از `bundle/` بازسازی می‌شود — بدون اینترنت.

#### ۳) بیلد و اجرا

```bash
npm run build
npm run start        # next start روی پورت 3000
PORT=3001 npm start  # تغییر پورت در صورت نیاز
```

#### ۴) اجرای دائمی (PM2)

```bash
pm2 start "npm run start" --name ayar-studio
pm2 save && pm2 startup
```

#### ۵) اتصال دامنه (Nginx)

```nginx
server {
    server_name ayarst.ir www.ayarst.ir;
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

### آپدیت نسخه‌های بعدی

```bash
git pull && npm install && npm run build && pm2 restart ayar-studio
```

---

## 🧰 اسکریپت‌ها

| اسکریپت | کار |
|---|---|
| `npm run dev` | اجرای توسعه روی پورت 3000 |
| `npm run assets` | آماده‌سازی رسانه‌ها/فونت‌ها (کپی/دانلود) |
| `npm run build` | آماده‌سازی رسانه‌ها + بیلد تولید |
| `npm run start` | اجرای سرور تولید |
| `npm run lint` | بررسی ESLint |

## ⚙️ متغیرهای محیط

| متغیر | توضیح |
|---|---|
| `DATABASE_URL` | مسیر SQLite (پیش‌فرض `file:../db/custom.db`) |
| `UPLOADS_DIR` | مسیر مطلق پوشه‌ی آپلودی‌های هاست برای `/uploads/*` |
| `AYAR_DATA_DIR` | پوشه‌ی دیتابیس و فایل‌های پنل `/owner` (پیش‌فرض `~/.ayar-stage`؛ روی هاست `~/.ayar-production`) |
| `AYAR_OWNER_KEY` | کلید ورود پنل `/owner`؛ اگر تنظیم نشود از `owner-key.txt` در پوشه‌ی داده خوانده می‌شود |

## 📄 مجوز

تمامی حقوق برای **استودیو عیار** محفوظ است.
