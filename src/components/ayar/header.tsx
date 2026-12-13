"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Header — هدر وفادار (parts/header.php)
 * لوگو ۴۲px + ناوبری دسکتاپ ۵ لینک؛ active با pathname.
 */
export function Header() {
  const pathname = usePathname();

  const links: [string, string][] = [
    ["/", "خانه"],
    ["/portfolio", "نمونه‌کارها"],
    ["/services", "خدمات"], ["/journal", "مجلهٔ عیار"],
    ["/order", "ثبت سفارش"],
    ["/about", "درباره"],
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="logo">
          <Link href="/" aria-label="استودیو عیار — خانه">
            { }
            <img src="/uploads/logo-horizontal.png" alt="استودیو عیار" />
          </Link>
        </div>
        <nav className="desktop-nav" aria-label="ناوبری اصلی">
          <ul>
            {links.map(([href, label]) => (
              <li key={href}>
                <Link
                  href={href}
                  className={pathname === href ? "active" : undefined}
                  aria-current={pathname === href ? "page" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
