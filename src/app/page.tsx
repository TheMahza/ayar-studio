import { HeroCinematic } from "@/components/ayar/hero-cinematic";
import { ServicesSection } from "@/components/ayar/services";
import { VideoShowcase } from "@/components/ayar/showcase-videos";
import { MeSection } from "@/components/ayar/me-section";
import { MahzaEcosystem } from "@/components/ayar/mahza-ecosystem";
import { PortfolioCarousel } from "@/components/ayar/portfolio-carousel";
import { HomeCategories } from "@/components/ayar/home-categories";
import { ProcessSection } from "@/components/ayar/process";
import { StatsSection } from "@/components/ayar/stats";
import { WhySection } from "@/components/ayar/why";
import { Testimonials } from "@/components/ayar/testimonials";
import { FaqSection } from "@/components/ayar/faq";
import { CtaFinal } from "@/components/ayar/cta-final";

/**
 * صفحه‌ی اصلی — هیروی سینمایی شخصی → خدمات → شوکیس نماهنگ (تخصص اصلی) →
 * معرفی من → دنیای محزا (بازآفرینیِ محتوای hub mahza.art) → کروسل نمونه‌کارها →
 * دسته‌بندی‌ها → فرآیند → آمار → چرا عیار → نظرات مشتریان → سوالات متداول → CTA نهایی.
 */
export default function HomePage() {
  return (
    <>
      <HeroCinematic />

      <main id="main-content" style={{ marginTop: "4rem" }}>
        <ServicesSection />
        <VideoShowcase />
        <MeSection />
        <MahzaEcosystem />
        <PortfolioCarousel />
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
