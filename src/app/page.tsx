import { HeroCinematic } from "@/components/ayar/hero-cinematic";
import { ServicesSection } from "@/components/ayar/services";
import { PortfolioCarousel } from "@/components/ayar/portfolio-carousel";
import { HomeCategories } from "@/components/ayar/home-categories";
import { ProcessSection } from "@/components/ayar/process";
import { StatsSection } from "@/components/ayar/stats";
import { WhySection } from "@/components/ayar/why";
import { Testimonials } from "@/components/ayar/testimonials";
import { FaqSection } from "@/components/ayar/faq";
import { CtaFinal } from "@/components/ayar/cta-final";

/**
 * صفحه‌ی اصلی — هیروی سینمایی → خدمات → کروسل نمونه‌کارها → دسته‌بندی‌ها →
 * فرآیند → آمار → چرا عیار → نظرات مشتریان → سوالات متداول → CTA نهایی.
 */
export default function HomePage() {
  return (
    <>
      <HeroCinematic />

      <main className="container" id="main-content" style={{ marginTop: "4rem" }}>
        <ServicesSection />
        <PortfolioCarousel />
        <HomeCategories />
        <ProcessSection />
        <StatsSection />
        <WhySection />
        <Testimonials />
        <FaqSection />
        <CtaFinal />
      </main>
    </>
  );
}
