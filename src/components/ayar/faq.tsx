"use client";

import Link from "next/link";
import { Reveal } from "@/components/ayar/reveal";

/**
 * FaqSection — سوالات متداول (details/summary بدون JS اضافه)
 * آیتم باز با رنگ طلایی و فلش چرخیده؛ + دکمه‌ی «سوال دیگری داری؟».
 */
const FAQS = [
  {
    q: "سفارش چطور ثبت می‌شود؟",
    a: "از صفحه‌ی ثبت سفارش، نوع پروژه و جزئیات انتخاب و ارسال می‌شود؛ پاسخ حداکثر ظرف ۲۴ ساعت داده می‌شود.",
  },
  {
    q: "هزینه‌ی پروژه چطور محاسبه می‌شود؟",
    a: "بعد از بررسی جزئیات و دشواری کار، پیشنهاد شفاف با زمان‌بندی دقیق اعلام می‌شود؛ بدون هزینه‌ی پنهان.",
  },
  {
    q: "چند مرحله اصلاح ممکن است؟",
    a: "در همه‌ی پروژه‌ها حداقل دو مرحله‌ی اصلاح پیش‌بینی شده تا نتیجه دقیقاً همان چیزی باشد که در ذهن است.",
  },
  {
    q: "زمان تحویل چقدر است؟",
    a: "بسته به نوع پروژه: ریل و پوستر حدود ۳ روز کاری، نماهنگ و تیزر تا یک هفته، هویت بصری کامل تا ۲ هفته.",
  },
  {
    q: "خروجی با چه کیفیتی تحویل می‌شود؟",
    a: "فایل نهایی با کیفیت اصلی و فرمت مناسب چاپ یا انتشار، به‌همراه راهنمای استفاده از منابع برند.",
  },
];

export function FaqSection() {
  return (
    <section className="home-section hs-faq">
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> سوالات متداول
        </div>
        <h2 className="hs-title">قبل از شروع پروژه بدانید</h2>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} className="faq-item" delay={0.04 + i * 0.05}>
              <details className="faq-details">
                <summary className="faq-q">
                  <span className="faq-q-text">{f.q}</span>
                  <span className="faq-chevron" aria-hidden>
                    <svg viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </summary>
                <p className="faq-a">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
        <div className="faq-more">
          <Link href="/order" className="ctas">
            سوال دیگری داری؟ ثبت سفارش و پرسش <span style={{ marginRight: "6px" }}>←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
