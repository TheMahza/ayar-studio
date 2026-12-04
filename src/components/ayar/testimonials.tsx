"use client";

import { Quote } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";

/**
 * Testimonials — نظرات مشتریان در صفحه‌ی اصلی
 * کارت‌های نقل‌قول با ستاره، آواتار حرف اول و نام کسب‌وکار.
 */
const TESTIMONIALS = [
  {
    text: "استودیو عیار لوگوی ما را طوری طراحی کرد که دقیقاً روح برند را منتقل می‌کند.",
    name: "علی محمدی",
    biz: "کافه سان‌رایز",
    avatar: "ع",
  },
  {
    text: "ریل‌هایی که ساخته شد بازخورد فوق‌العاده‌ای از مخاطبین گرفت؛ همکاری دوباره قطعی است.",
    name: "سارا رضایی",
    biz: "برند پوشاک نسیم",
    avatar: "س",
  },
  {
    text: "پوسترهای مذهبی با کیفیتی فراتر از انتظار تحویل شد؛ کیفیت و نظم کار مثال‌زدنی است.",
    name: "مهدی کریمی",
    biz: "هیئت الزهرا (س)",
    avatar: "م",
  },
];

export function Testimonials() {
  return (
    <section className="home-section hs-testi">
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> نظرات مشتریان
        </div>
        <h2 className="hs-title">مشتریان چه می‌گویند؟</h2>
        <div className="testi-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} className="testi-card" delay={0.05 + i * 0.08}>
              <div className="testi-quote-icon" aria-hidden>
                <Quote size={15} />
              </div>
              <div className="testi-stars" aria-label="امتیاز ۵ از ۵">
                ★★★★★
              </div>
              <p className="testi-text">{t.text}</p>
              <div className="testi-author">
                <div className="testi-avatar">{t.avatar}</div>
                <div>
                  <div className="testi-name">{t.name}</div>
                  <div className="testi-biz">{t.biz}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
