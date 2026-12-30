import {settings} from "@/lib/desk";
export function Footer() {
  return (
    <footer className="end">
      <div className="studio-wrap">
        <a href="/">
          <img
            src="/uploads/logo-horizontal.png"
            width="145"
            alt="استودیو عیار"
          />
        </a>
        <nav>
          <a href="/portfolio">نمونه‌کارها</a>
          <a href="/services">خدمات</a>
          <a href="/process">فرایند همکاری</a>
          <a href="/blog">بلاگ عیار</a>
          <a href="/about">درباره</a>
        <a href="/host">مرکز دانلود</a>
        <a href="/privacy">حریم خصوصی</a></nav>
        <a href={"https://eitaa.com/"+settings().eitaa}>تماس در ایتا ←</a>
      </div>
    </footer>
  );
}
