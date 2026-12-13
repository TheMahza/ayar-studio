import { Menu, Search } from "lucide-react";
const links = [
  ["/", "خانه"],
  ["/portfolio", "نمونه‌کارها"],
  ["/nemahang", "نماهنگ‌ها"],
  ["/gallery", "گالری"],
  ["/services", "خدمات"],
  ["/process", "فرایند همکاری"],
  ["/journal", "مجله"],
  ["/about", "درباره"],
  ["/order", "ثبت سفارش"],
];
export function Header() {
  const menu = links.map(([href, title]) => (
    <a href={href} key={href}>
      {title}
    </a>
  ));
  return (
    <header className="mast">
      <div className="studio-wrap">
        <a href="/">
          <img src="/uploads/logo-horizontal.png" alt="استودیو عیار" />
        </a>
        <nav>{menu}</nav>
        <div>
          <a href="/portfolio#search" aria-label="جست‌وجو">
            <Search />
          </a>
          <details>
            <summary aria-label="صفحه‌ها">
              <Menu />
            </summary>
            <nav>{menu}</nav>
          </details>
        </div>
      </div>
    </header>
  );
}
