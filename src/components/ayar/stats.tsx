"use client";

import { useEffect, useRef } from "react";
import { Layers, Users, CalendarCheck, Zap } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";
import { toFa } from "@/data/ayar";

/**
 * StatsSection — آمار و دستاوردها (index.php بخش ۴ + شمارنده‌ی جاوااسکریپت)
 * شمارش با easing مکعب (۱.۴ ثانیه) و رقم فارسی — مثل animateCount اصلی.
 */
const STATS = [
  { icon: Layers, count: 120, under: false, label: "پروژه تکمیل‌شده" },
  { icon: Users, count: 112, under: false, label: "مشتری راضی" },
  { icon: CalendarCheck, count: 3, under: false, label: "سال تجربه" },
  { icon: Zap, count: 8, under: true, label: "ساعت پاسخ‌گویی" },
];

function Counter({
  target,
  className = "stat-num",
}: {
  target: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    let started = false;
    const animate = () => {
      const dur = 1400;
      const t0 = performance.now();
      const step = (ts: number) => {
        const p = Math.min((ts - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = toFa(Math.floor(eased * target));
        if (p < 1) raf = requestAnimationFrame(step);
        else el.textContent = toFa(target);
      };
      raf = requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started) {
            started = true;
            animate();
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);

  return (
    <div className={className} data-count={target} ref={ref}>
      ۰
    </div>
  );
}

export function StatsSection() {
  return (
    <section className="home-section hs-stats">
      <div className="container">
        <div className="stats-grid">
          {STATS.map((s, i) => (
            <Reveal key={s.label} className="stat-box" delay={0.05 + i * 0.05}>
              <div className="stat-icon">
                <s.icon aria-hidden />
              </div>
              <Counter
                target={s.count}
                className={s.under ? "stat-num stat-num-under" : "stat-num"}
              />
              <div className="stat-lbl">{s.label}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
