"use client";

import Link from "next/link";

/**
 * Footer — فوتر وفادار (parts/footer.php)
 * لوگو + تگ‌لاین + سوشال‌ها + سه ستون + بازگشت به بالا + کپی‌رایت ۱۴۰۵
 */
const SOCIALS = [
  { l: "آپارات", icon: "/uploads/icon-aparat.png", href: "https://aparat.com/AyarStudio" },
  { l: "ایتا", icon: "/uploads/icon-eitaa.png", href: "https://eitaa.com/AyarStudio" },
  { l: "اینستاگرام", icon: "/uploads/icon-instagram.png", href: "https://instagram.com/studio.ayar" },
];

const COLS: { h: string; links: [string, string][] }[] = [
  {
    h: "دسترسی سریع",
    links: [
      ["/", "خانه"],
      ["/portfolio", "نمونه کارها"],
      ["/#services", "خدمات"],
      ["/order", "تماس با ما"],
    ],
  },
  {
    h: "خدمات ما",
    links: [
      ["/portfolio", "طراحی تبلیغاتی"],
      ["/portfolio", "تدوین ویدیو"],
      ["/portfolio", "طراحی لوگو"],
    ],
  },
  {
    h: "شبکه‌های اجتماعی",
    links: [
      ["https://aparat.com/AyarStudio", "آپارات"],
      ["https://eitaa.com/AyarStudio", "ایتا"],
      ["https://instagram.com/studio.ayar", "اینستاگرام"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-logo">
            { }
            <img
              src="/uploads/logo-horizontal.png"
              alt="استودیو عیار"
              className="footer-logo-img"
            />
          </div>
          <p className="footer-tagline">
            خلق تصویر ماندگار و حرفه‌ای برای برند شما در دنیای دیجیتال
          </p>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.l}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.l}
              >
                { }
                <img src={s.icon} alt={s.l} className="social-icon" />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-links-wrapper">
          {COLS.map((col) => (
            <div className="footer-col" key={col.h}>
              <h4>{col.h}</h4>
              <ul>
                {col.links.map(([href, label]) =>
                  href.startsWith("http") ? (
                    <li key={label}>
                      <a href={href} target="_blank" rel="noopener noreferrer">
                        {label}
                      </a>
                    </li>
                  ) : (
                    <li key={label}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="scroll-to-top"
          aria-label="بازگشت به بالا"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>

        <div className="footer-bottom">
          <p>
            تمامی حقوق برای <span className="gold-text">استودیو عیار</span> محفوظ است ©
            ۱۴۰۵
          </p>
        </div>
      </div>
    </footer>
  );
}
