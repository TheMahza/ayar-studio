import Link from "next/link";
import { Home } from "lucide-react";

/** ۴۰۴ — بازسازی وفادارِ 404.html (بدون هدر و فوتر) */
export default function NotFound() {
  return (
    <main>
      {/* صفحه‌ی 404 اصلی بدون هدر/فوتر است — chrome مخفی می‌شود */}
      <style>{`header.site-header,footer.site-footer,.bottom-nav,#scroll-progress{display:none!important}`}</style>
      <div className="error-404">
        <div className="code">۴۰۴</div>
        <h1>صفحه‌ای که دنبالش بودی پیدا نشد!</h1>
        <p className="error-text">
          شاید آدرس را اشتباه تایپ کرده‌ای یا صفحه حذف شده باشد.
        </p>
        <Link href="/" className="home-link">
          <Home size={14} aria-hidden /> بازگشت به خانه
        </Link>
        <div className="suggestion">
          یا می‌توانی از <Link href="/portfolio">نمونه کارها</Link> دیدن کنی.
        </div>
      </div>
    </main>
  );
}
