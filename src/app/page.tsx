import { HeroCinematic } from "@/components/ayar/hero-cinematic";
import { ServicesSection } from "@/components/ayar/services";
import { PortfolioCarousel } from "@/components/ayar/portfolio-carousel";
import { BeforeAfter } from "@/components/ayar/before-after";
import { ProcessSection } from "@/components/ayar/process";
import { StatsSection } from "@/components/ayar/stats";
import { WhySection } from "@/components/ayar/why";
import { CtaFinal } from "@/components/ayar/cta-final";

/**
 * صفحه‌ی اصلی — بازسازی وفادارِ index.php:
 * هیروی سینمایی → خدمات → کروسل نمونه‌کارها → قبل/بعد → فرآیند →
 * آمار → چرا عیار → CTA نهایی.
 */
export default function HomePage() {
  return (
    <>
      <HeroCinematic />

      <main className="container" id="main-content" style={{ marginTop: "4rem" }}>
        <ServicesSection />
        <PortfolioCarousel />
        <BeforeAfter />
        <ProcessSection />
        <StatsSection />
        <WhySection />
        <CtaFinal />
      </main>
    </>
  );
}
