"use client";

import { Reveal } from "@/components/ayar/reveal";

/**
 * ProcessSection — فرآیند کار (index.php بخش ۳)
 * چهار قدم با خط اتصال که موقع ورود به دید پر می‌شود (home-redesign).
 */
const STEPS = [
  { num: "۱", title: "مشاوره اولیه", desc: "با شما گفتگو می‌کنیم تا نیازها، اهداف و چشم‌انداز پروژه را کامل درک کنیم" },
  { num: "۲", title: "ارائه پیشنهاد", desc: "ایده‌های خلاقانه و پیشنهاد اجرایی شفاف با زمان‌بندی و قیمت دقیق" },
  { num: "۳", title: "تولید و اجرا", desc: "با ابزارهای روز دنیا و خلاقیت تیم، پروژه را به بهترین شکل اجرا می‌کنیم" },
  { num: "۴", title: "تحویل نهایی", desc: "فایل نهایی با کیفیت بالا تحویل داده می‌شود و پشتیبانی پس از تحویل داریم" },
];

export function ProcessSection() {
  return (
    <section className="home-section hs-process">
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> فرآیند کار
        </div>
        <h2 className="hs-title">چطور کار می‌کنیم؟</h2>
        <div className="process-steps">
          {STEPS.map((p, i) => (
            <Reveal
              key={p.num}
              className="proc-item"
              delay={0.05 + i * 0.05}
            >
              <div className="proc-num">{p.num}</div>
              <div className={`proc-line${i === STEPS.length - 1 ? " proc-line-last" : ""}`} />
              <div className="proc-content">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
