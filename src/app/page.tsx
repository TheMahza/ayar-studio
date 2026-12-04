import { HeroCinematic } from "@/components/ayar/hero-cinematic";
import { ServicesSection } from "@/components/ayar/services";
import { PortfolioCarousel } from "@/components/ayar/portfolio-carousel";
import { VideoShowcase } from "@/components/ayar/showcase-videos";
import { HomeCategories } from "@/components/ayar/home-categories";
import { ProcessSection } from "@/components/ayar/process";
import { StatsSection } from "@/components/ayar/stats";
import { WhySection } from "@/components/ayar/why";
import { Testimonials } from "@/components/ayar/testimonials";
import { FaqSection } from "@/components/ayar/faq";
import { CtaFinal } from "@/components/ayar/cta-final";

/**
 * صفحه‌ی اصلی — هیروی سینمایی → خدمات → کروسل نمونه‌کارها →
 * شوکیس نماهنگ (تمام‌عرض) → دسته‌بندی‌ها → فرآیند → آمار → چرا عیار →
 * نظرات مشتریان → سوالات متداول → CTA نهایی.
 */
export default function HomePage() {
  return (
    <>
      <HeroCinematic />

      <main id="main-content" style={{ marginTop: "4rem" }}>
        <ServicesSection />
        <PortfolioCarousel />
        <VideoShowcase />
        <HomeCategories />
        <ProcessSection />
        <StatsSection />
        <WhySection />
        <Testimonials />
        <FaqSection />
        <div className="container">
          <CtaFinal />
        </div>
      </main>
    </>
  );
}
