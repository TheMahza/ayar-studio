"use client";

import { useEffect, useRef } from "react";
import { Palette, PenTool, Film, Smartphone } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";

/**
 * ServicesSection — خدمات ما (index.php بخش ۱ + home-redesign)
 * اسپاتلایت دنبال‌کننده‌ی نشانگر روی کارت‌ها (initSpotlight) — فقط دسکتاپ.
 */
const SERVICES = [
  {
    num: "۰۱",
    icon: Palette,
    title: "طراحی گرافیک",
    desc: "هویت بصری، پوستر، بنر تبلیغاتی و طراحی‌های مذهبی با سبک منحصربه‌فرد",
  },
  {
    num: "۰۲",
    icon: PenTool,
    title: "طراحی لوگو",
    desc: "خلق نشان تجاری ماندگار که شخصیت برند شما را در یک نگاه منتقل می‌کند",
  },
  {
    num: "۰۳",
    icon: Film,
    title: "تدوین ویدیو",
    desc: "تدوین حرفه‌ای ویدیوهای بلند و کوتاه با جلوه‌های بصری خیره‌کننده",
  },
  {
    num: "۰۴",
    icon: Smartphone,
    title: "تولید محتوا",
    desc: "محتوای شبکه‌های اجتماعی با ریل‌های جذاب و موشن‌گرافیک‌های حرفه‌ای",
  },
];

export function ServicesSection() {
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const grid = gridRef.current;
    if (!grid) return;

    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement).closest?.(".srv-card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      card.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    };
    grid.addEventListener("pointermove", onMove, { passive: true });
    return () => grid.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="home-section hs-services">
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> خدمات ما
        </div>
        <h2 className="hs-title">چه خدماتی ارائه می‌دهیم؟</h2>
        <div className="services-grid" ref={gridRef}>
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} className="srv-card" delay={0.05 + i * 0.07}>
              <span className="srv-num">{s.num}</span>
              <div className="srv-icon">
                <s.icon aria-hidden />
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
