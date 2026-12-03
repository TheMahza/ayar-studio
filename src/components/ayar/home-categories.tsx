"use client";

import Link from "next/link";
import { Brush, Moon, PenTool, Film, Scissors, ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";
import { CATEGORIES, ITEMS, toFa } from "@/data/ayar";

/**
 * HomeCategories — دسته‌بندی‌های نمونه‌کار در صفحه‌ی اصلی
 * کارت‌های گرادیانی با شمارنده‌ی پروژه‌ها + لینک مستقیم به فیلتر گالری در نمونه‌کارها.
 */
const ICONS: Record<string, typeof Brush> = {
  "ad-design": Brush,
  "mazhabi-design": Moon,
  "logo-design": PenTool,
  "short-video": Film,
  "video-editing": Scissors,
};

export function HomeCategories() {
  const counts = new Map<string, number>();
  ITEMS.forEach((i) => counts.set(i.category, (counts.get(i.category) ?? 0) + 1));

  return (
    <section className="home-section hs-cats">
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> دسته‌بندی‌ها
        </div>
        <h2 className="hs-title">حوزه‌های تخصصی عیار</h2>
        <div className="cats-grid">
          {CATEGORIES.map((c, i) => {
            const Icon = ICONS[c.slug] ?? Brush;
            return (
              <Reveal
                key={c.slug}
                className="cat-card"
                delay={0.04 + i * 0.06}
                style={{ "--c1": c.c1, "--c2": c.c2 } as React.CSSProperties}
              >
                <Link href={`/portfolio?cat=${c.slug}`} className="cat-card-link">
                  <div className="cat-card-glow" aria-hidden />
                  <div className="cat-card-icon">
                    <Icon aria-hidden />
                  </div>
                  <div className="cat-card-name">{c.name}</div>
                  <div className="cat-card-meta">
                    {toFa(counts.get(c.slug) ?? 0)} پروژه
                  </div>
                  <div className="cat-card-arrow">
                    <ArrowLeft size={11} aria-hidden /> مشاهده
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
