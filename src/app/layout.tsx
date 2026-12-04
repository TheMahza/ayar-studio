import type { Metadata, Viewport } from "next";
import "./globals.css";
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
    default: "استودیو عیار | خلق تصویر ماندگار",
    template: "%s | استودیو عیار",
  },
  description:
    "استودیو عیار ارائه‌دهنده خدمات حرفه‌ای عکاسی، فیلمبرداری، تدوین و تولید محتوای دیجیتال",
  alternates: { canonical: "/" },
  openGraph: {
    title: "استودیو عیار | خلق تصویر ماندگار",
    description: "خدمات حرفه‌ای عکاسی، فیلمبرداری، تدوین و تولید محتوای دیجیتال",
    url: SITE_URL,
    type: "website",
    locale: "fa_IR",
  },
};

/* Schema JSON-LD — مثل index.php اصلی */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "استودیو عیار",
      url: SITE_URL,
      logo: `${SITE_URL}/uploads/logo-mark.png`,
      description: "استودیو خلاقانه عکاسی، فیلمبرداری، تدوین و تولید محتوا",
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
