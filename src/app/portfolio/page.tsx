import type { Metadata } from "next";
import {
  PfHero,
  PfFeatured,
  PfCats,
  PfLatest,
  PfStats,
  PfProof,
  PfCta,
} from "@/components/ayar/portfolio-sections";

/** صفحه‌ی نمونه کارها — بازسازی وفادارِ portfolio.php */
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
        <PfLatest />
        <PfStats />
        <PfProof />
      </div>
      <div className="pf-wrap">
        <PfCta />
      </div>
    </>
  );
}
