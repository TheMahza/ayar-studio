import type { Metadata } from "next";
import { Suspense } from "react";
import {
  PfHero,
  PfFeatured,
  PfCats,
  PfStats,
  PfProof,
  PfCta,
} from "@/components/ayar/portfolio-sections";
import { GalleryGrid } from "@/components/ayar/gallery-grid";

/** صفحه‌ی نمونه کارها — پورتفولیو + گالری کامل (جستجو/فیلتر/میسونری) */
export const metadata: Metadata = {
  title: "نمونه کارها",
  description: "مجموعه‌ای از خلاقانه‌ترین پروژه‌های طراحی، تدوین و هویت بصری استودیو عیار",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PfHero />
      <div className="pf-wrap">
        <PfFeatured />
        <PfCats />
        <section className="pf-gallery" id="pf-grid-anchor">
          <div className="pf-eyebrow">
            <span className="bdot" /> همه نمونه‌کارها
          </div>
          <Suspense fallback={<div className="gal-count">در حال بارگذاری…</div>}>
            <GalleryGrid />
          </Suspense>
        </section>
        <PfStats />
        <PfProof />
      </div>
      <div className="pf-wrap">
        <PfCta />
      </div>
    </>
  );
}
