"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  Brush,
  Moon,
  PenTool,
  Film,
  Scissors,
  ArrowLeft,
  Star,
  Layers,
  Users,
  CalendarCheck,
} from "lucide-react";
import { PfReveal, Reveal } from "@/components/ayar/reveal";
import { ITEMS, CATEGORIES, findItem, toFa, catName } from "@/data/ayar";

/**
 * صفحه‌ی نمونه کارها — بازسازی وفادارِ portfolio.php
 * pf-hero + پروژه منتخب + دسته‌بندی‌ها + آخرین آثار + آمار + نظرات + CTA
 */

const HERO_OFFSET_FN = () => 0;

export function PfHero() {
  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("pf-grid-anchor");
    if (!target) return;
    const hdr = document.querySelector("header.site-header");
    const offset = hdr ? hdr.offsetHeight + 16 : 72;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: "smooth",
    });
  };

  return (
    <section className="pf-hero">
      <div className="pf-hero-glow" />
      <div className="pf-hero-dots" />
      <div className="pf-hero-scan" />
      <div className="pf-hero-inner pf-reveal">
        <div className="pf-eyebrow" style={{ justifyContent: "center" }}>
          <span className="bdot" /> نمونه کارها
        </div>
        <div className="pf-hero-line">
          <span />
          <span
            className="bdot"
            style={{ width: "4px", height: "4px", background: "rgba(255,215,0,.4)" }}
          />
          <span />
        </div>
        <h1 className="pf-hero-title">
          هر پروژه، یک <span className="gg">امضای جدید</span> است
        </h1>
        <p className="pf-hero-sub">مجموعه ای از خلاقانه ترین پروژه های طراحی و تدوین</p>
        <div className="pf-hero-cta">
          <a href="#pf-grid-anchor" className="ctap" onClick={scrollTo}>
            <span className="ctashine" />
            مشاهده پروژه‌ها
          </a>
          <Link href="/order" className="pf-btn-ghost">
            ثبت سفارش
          </Link>
        </div>
        <div className="pf-hero-badge">طراحی · تدوین · هویت بصری</div>
      </div>
    </section>
  );
}

/* ── پروژه منتخب ── */
export function PfFeatured() {
  const item = ITEMS.find((i) => i.featured) ?? ITEMS[ITEMS.length - 1];
  if (!item) return null;

  return (
    <PfReveal className="pf-featured">
      <div className="pf-eyebrow">
        <span className="bdot" /> پروژه منتخب
      </div>
      <Link href={`/portfolio/${item.id}`} className="pf-featured-card">
        <div className="pf-featured-media">
          { }
          <img src={item.mediaUrl} alt={item.title} loading="lazy" />
        </div>
        <div className="pf-featured-scrim" />
        <div className="pf-featured-corner" />
        <span className="pf-featured-corner-icon">
          <Star size={10} aria-hidden />
        </span>
        <div className="pf-featured-content">
          <div className="pf-featured-text">
            <span className="pf-featured-tag">
              <Star size={9} aria-hidden /> پروژه منتخب
            </span>
            <h3 className="pf-featured-title">{item.title}</h3>
            <p className="pf-featured-meta">{catName(item.category)}</p>
          </div>
          <div className="pf-featured-arrow">
            <ArrowLeft size={13} aria-hidden />
          </div>
        </div>
      </Link>
    </PfReveal>
  );
}

/* ── کارت‌های دسته‌بندی ── */
const CAT_ICONS: Record<string, typeof Brush> = {
  "ad-design": Brush,
  "mazhabi-design": Moon,
  "logo-design": PenTool,
  "short-video": Film,
  "video-editing": Scissors,
};

export function PfCats() {
  return (
    <PfReveal className="pf-cats" as="section">
      <div className="pf-eyebrow">
        <span className="bdot" /> دسته‌بندی‌ها
      </div>
      <div className="pf-cats-grid">
        {CATEGORIES.map((c) => {
          const Icon = CAT_ICONS[c.slug] ?? Brush;
          return (
            <Link
              key={c.slug}
              href={`/gallery?cat=${c.slug}`}
              className="pf-cat-card"
              style={{ "--c1": c.c1, "--c2": c.c2 } as React.CSSProperties}
            >
              <div className="pf-cat-icon">
                <Icon aria-hidden />
              </div>
              <div className="pf-cat-name">{c.name}</div>
              <div className="pf-cat-arrow">
                <ArrowLeft size={10} aria-hidden /> مشاهده
              </div>
            </Link>
          );
        })}
      </div>
    </PfReveal>
  );
}

/* ── آخرین آثار — کروسلِ همه‌ی آیتم‌ها ── */
export function PfLatest() {
  const wrapRef = useRef<HTMLDivElement | null>(null);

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
  }, []);

  const items = [...ITEMS].sort((a, b) => b.id - a.id);

  return (
    <main className="pf-portfolio-main" ref={wrapRef}>
      <div className="pf-eyebrow">
        <span className="bdot" /> آخرین آثار
      </div>
      <div className="carousel-wrapper">
        <div className="carousel-container" dir="rtl">
          {items.map((it) => (
            <Link key={it.id} href={`/portfolio/${it.id}`} className="carousel-item">
              { }
              <img src={it.mediaUrl} alt={it.title} loading="lazy" />
              <div className="item-title">{it.title}</div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

/* ── آمار پورتفولیو ── */
function PfCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);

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
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = toFa(Math.floor(e * target));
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
    <span>
      <span className="pf-count" data-count={target} ref={ref}>
        ۰
      </span>
      <span className="pf-stat-suffix">{suffix}</span>
    </span>
  );
}

const PF_STATS = [
  { target: 120, suffix: "+", label: "پروژه تکمیل‌شده", icon: Layers },
  { target: 80, suffix: "+", label: "مشتری راضی", icon: Users },
  { target: 1, suffix: "+", label: "سال تجربه", icon: CalendarCheck },
  { target: 98, suffix: "٪", label: "رضایت مشتریان", icon: Star },
];

export function PfStats() {
  return (
    <PfReveal className="pf-stats">
      <div className="pf-stats-grid">
        {PF_STATS.map((s) => (
          <div className="pf-stat" key={s.label}>
            <div className="pf-stat-num">
              <PfCounter target={s.target} suffix={s.suffix} />
            </div>
            <div className="pf-stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </PfReveal>
  );
}

/* ── نظرات مشتریان ── */
const PROOFS = [
  {
    text: "استودیو عیار لوگوی ما رو طوری طراحی کرد که دقیقاً روح برندمون رو منتقل می‌کنه.",
    name: "علی محمدی",
    biz: "کافه سان‌رایز",
    avatar: "ع",
  },
  {
    text: "ریل‌هایی که برامون ساختن بازخورد فوق‌العاده‌ای از مخاطبین گرفت. حتماً دوباره کار می‌کنیم.",
    name: "سارا رضایی",
    biz: "برند پوشاک نسیم",
    avatar: "س",
  },
  {
    text: "پوسترهای مذهبی‌مون با کیفیتی که انتظار نداشتیم تحویل داده شد. خدا خیرشون بده.",
    name: "مهدی کریمی",
    biz: "هیئت الزهرا(س)",
    avatar: "م",
  },
];

export function PfProof() {
  return (
    <PfReveal className="pf-proof">
      <div className="pf-eyebrow">
        <span className="bdot" /> نظرات مشتریان
      </div>
      <div className="pf-proof-grid">
        {PROOFS.map((p) => (
          <div className="pf-proof-card" key={p.name}>
            <div className="pf-proof-stars">★★★★★</div>
            <p className="pf-proof-text">{p.text}</p>
            <div className="pf-proof-author">
              <div className="pf-proof-avatar">{p.avatar}</div>
              <div>
                <div className="pf-proof-name">{p.name}</div>
                <div className="pf-proof-biz">{p.biz}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </PfReveal>
  );
}

/* ── CTA نهایی پورتفولیو ── */
export function PfCta() {
  return (
    <PfReveal className="pf-cta">
      <div className="pf-cta-orb" aria-hidden />
      <div className="pf-cta-orb pf-cta-orb2" aria-hidden />
      <div className="pf-cta-inner">
        <h2 className="pf-cta-title">
          پروژه بعدی می‌تواند
          <br />
          <span className="gold-grad">متعلق به شما</span> باشد
        </h2>
        <p className="pf-cta-sub">از مشاوره رایگان تا تحویل نهایی، کنارتان هستیم</p>
        <Link href="/order" className="ctap">
          <span className="ctashine" />
          <span className="ctaicon">✦</span>
          همین الان سفارش بده
          <span className="ctaarrow">←</span>
        </Link>
      </div>
    </PfReveal>
  );
}

export { findItem };
