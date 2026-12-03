"use client";

import Link from "next/link";
import { Reveal } from "@/components/ayar/reveal";

/**
 * CtaFinal — بنر سفارش CTA (index.php بخش ۶)
 * دو اورب شناور + گرید ریز پس‌زمینه + دکمه‌ی اصلی با رینگ پالسی.
 */
export function CtaFinal() {
  return (
    <Reveal className="hs-cta-final">
      <div className="cta-final-orb" aria-hidden />
      <div className="cta-final-orb cfo2" aria-hidden />
      <div className="cta-final-inner">
        <div className="hs-label hs-label-center">
          <span className="bdot" /> شروع پروژه
        </div>
        <h2 className="cta-final-title">
          آماده‌ای ایده‌ات رو <span className="gold-grad">ماندگار</span> کنیم؟
        </h2>
        <p className="cta-final-sub">از مشاوره رایگان تا تحویل نهایی، کنارت هستیم</p>
        <div className="cta-final-btns">
          <Link href="/order" className="ctap">
            <span className="ctashine" />
            <span className="ctaicon">✦</span>
            همین الان سفارش بده
            <span className="ctaarrow">←</span>
          </Link>
          <Link href="/about" className="ctas">
            بیشتر بدانید
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
