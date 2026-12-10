import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./mahza.css";
import { SiteIntro } from "@/components/ayar/intro";
import { ScrollProgress } from "@/components/ayar/scroll-progress";
import { Header } from "@/components/ayar/header";
import { BottomNav } from "@/components/ayar/bottom-nav";
import { Footer } from "@/components/ayar/footer";
import { Ripple } from "@/components/ayar/ripple";

const SITE_URL = "https://ayarst.ir";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#030306",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "محمدحنان زارع | استودیو عیار — خلق تصویر ماندگار",
    template: "%s | استودیو عیار",
  },
  description:
    "محمدحنان زارع؛ سازنده نماهنگ، تدوینگر و بنیان‌گذار استودیو عیار. نماهنگ می‌سازد، تدوین می‌کند و طراحی می‌کند.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "محمدحنان زارع | استودیو عیار — خلق تصویر ماندگار",
    description:
      "سازنده نماهنگ، تدوینگر و بنیان‌گذار استودیو عیار. مشاهده نماهنگ‌ها و سفارش پروژه.",
    url: SITE_URL,
    type: "website",
    locale: "fa_IR",
  },
};

/* Schema JSON-LD — مثل index.php اصلی (نسخه‌ی شخصی) */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ayarst.ir/#mohammadhanan-zare",
      name: "محمدحنان زارع",
      alternateName: ["Mohammad Hanan Zare", "Mohammadhanan Zare", "محزا", "Mahza"],
      url: SITE_URL,
      mainEntityOfPage: "https://ayarst.ir/about",
      jobTitle: "سازنده نماهنگ و تدوینگر",
      description:
        "سازنده نماهنگ، تدوینگر و طراح؛ بنیان‌گذار استودیو عیار و مالک برند محزا (mahza.art).",
      worksFor: { "@type": "Organization", name: "استودیو عیار", url: SITE_URL },
      knowsAbout: [
        "نماهنگ",
        "تدوین ویدیو",
        "طراحی گرافیک",
        "طراحی لوگو",
        "طراحی وب",
        "ساخت بازی و بات",
      ],
      sameAs: [
        "https://instagram.com/studio.ayar",
        "https://eitaa.com/AyarStudio",
        "https://aparat.com/AyarStudio",
      ],
    },
    {
      "@type": "Organization",
      "@id": "https://ayarst.ir/#organization",
      name: "استودیو عیار",
      url: SITE_URL,
      logo: `${SITE_URL}/uploads/logo-mark.png`,
      description: "استودیو خلاقانه عکاسی، فیلمبرداری، تدوین و تولید محتوا",
      founder: { "@id": "https://ayarst.ir/#mohammadhanan-zare" },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        availableLanguage: "Persian",
      },
      sameAs: [
        "https://instagram.com/studio.ayar",
        "https://eitaa.com/AyarStudio",
        "https://aparat.com/AyarStudio",
      ],
    },
    {
      "@type": "WebSite",
      name: "استودیو عیار",
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="home-page">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* اینتروی لوگو — هر بار لود صفحه */}
        <SiteIntro />
        <ScrollProgress />
        <Ripple />

        <Header />
        {children}
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
