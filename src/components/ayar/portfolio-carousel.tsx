"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { recentItems, type AyarItem } from "@/data/ayar";

/**
 * PortfolioCarousel — آخرین نمونه کارها (index.php بخش ۲ + loadHomePortfolio)
 * کروسل افقی با دکمه‌های اسکرول + ظهور پله‌ای کارت‌ها (animateCards) +
 * پارالاکس گلوی پس‌زمینه (initParallax).
 */
export function PortfolioCarousel() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const secRef = useRef<HTMLElement | null>(null);
  const pxoRef = useRef<HTMLDivElement | null>(null);
  const [items] = useState<AyarItem[]>(() => recentItems());

  /* reveal خودِ سکشن (initReveal) */
  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  /* ظهور پله‌ای کارت‌ها (animateCards) */
  useEffect(() => {
    const cards = wrapRef.current?.querySelectorAll(".carousel-item") ?? [];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            setTimeout(() => e.target.classList.add("visible"), i * 55);
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.07 },
    );
    cards.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, [items]);

  /* پارالاکس سبک گلوی پس‌زمینه (initParallax) */
  useEffect(() => {
    const pxo = pxoRef.current;
    if (!pxo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = pxo.parentElement?.getBoundingClientRect();
      if (!rect) return;
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const shift = (progress - 0.5) * 46;
      pxo.style.transform = `translate3d(0, ${shift}px, 0)`;
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const carousel = wrapRef.current?.querySelector<HTMLElement>(".carousel-container");
    carousel?.scrollTo({ left: carousel.scrollLeft + dir * 300, behavior: "smooth" });
  };

  return (
    <section className="home-section reveal hs-portfolio-wrap" ref={secRef as React.Ref<HTMLElement>}>
      <div className="pxo-clip" aria-hidden>
        <div className="pxo" ref={pxoRef} />
      </div>
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> نمونه کارها
        </div>
        <h2 className="hs-title">آخرین پروژه‌های ما</h2>
        <div className="carousel-wrapper" ref={wrapRef}>
          <button
            type="button"
            className="scroll-btn left"
            aria-label="اسکرول به قبل"
            onClick={() => scrollBy(1)}
          >
            <ChevronRight aria-hidden />
          </button>
          <div className="carousel-container" dir="rtl">
            {items.map((it) => (
              <Link key={it.id} href={`/portfolio/${it.id}`} className="carousel-item">
                { }
                <img src={it.mediaUrl} alt={it.title} loading="lazy" />
                <div className="item-title">{it.title}</div>
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="scroll-btn right"
            aria-label="اسکرول به بعد"
            onClick={() => scrollBy(-1)}
          >
            <ChevronLeft aria-hidden />
          </button>
        </div>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link href="/portfolio" className="ctas">
            دیدن همه نمونه کارها <span style={{ marginRight: "6px" }}>←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
