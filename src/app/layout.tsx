import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const ayandeh = localFont({
  src: [
    { path: "../fonts/Ayandeh-Light.woff2", weight: "300", style: "normal" },
    { path: "../fonts/Ayandeh-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Ayandeh-Bold.woff2", weight: "700", style: "normal" },
    { path: "../fonts/Ayandeh-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-ayandeh",
  display: "swap",
});

const SITE_URL = "https://mohammadhananzare.com";
const SITE_NAME = "استودیو عیار — محمدحنان زارع";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#030306",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "استودیو عیار | محمدحنان زارع — تدوینگر و کارگردان نماهنگ",
    template: "%s | استودیو عیار",
  },
  description:
    "استودیو عیار؛ جایی که تصویر به عیارِ طلا می‌رسد. تدوین نماهنگ، کارگردانی، هویت بصری و ساخت محصول — قاب‌به‌قاب، بدون واسطه، از دست یک نفر: محمدحنان زارع.",
  keywords: [
    "محمدحنان زارع",
    "Mohammad Hanan Zare",
    "استودیو عیار",
    "Studio Ayar",
    "تدوینگر",
    "کارگردان نماهنگ",
    "تدوین نماهنگ",
    "تدوین ویدیو",
    "موشن گرافیک",
    "هویت بصری",
    "پوستر",
    "BozPoint",
  ],
  authors: [{ name: "محمدحنان زارع", url: SITE_URL }],
  creator: "محمدحنان زارع",
  publisher: "استودیو عیار",
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    title: "استودیو عیار — هر قاب، به عیارِ طلا",
    description:
      "تدوین نماهنگ، کارگردانی و هویت بصری با وسواسِ یک جواهرساز؛ قاب‌به‌قاب، بدون واسطه. سازنده‌ی BozPoint با بیش از ۱۵ هزار کاربر.",
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary_large_image",
    title: "استودیو عیار — هر قاب، به عیارِ طلا",
    description:
      "تدوین نماهنگ و کارگردانی با وسواسِ یک جواهرساز. سازنده‌ی BozPoint با +۱۵,۰۰۰ کاربر.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "محمدحنان زارع",
      alternateName: "Mohammad Hanan Zare",
      jobTitle: "تدوینگر و کارگردان نماهنگ",
      description:
        "بنیان‌گذار استودیو عیار و سازنده‌ی BozPoint؛ تدوین، کارگردانی نماهنگ، طراحی بصری و توسعه محصول.",
      url: SITE_URL,
      knowsAbout: ["تدوین ویدیو", "کارگردانی نماهنگ", "هویت بصری", "موشن گرافیک", "توسعه محصول"],
      founder: [
        { "@type": "Organization", name: "استودیو عیار" },
        { "@type": "Organization", name: "BozPoint" },
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#studio`,
      name: "استودیو عیار",
      slogan: "هر قاب، به عیارِ طلا",
      description:
        "استودیوی شخصی تدوین و کارگردانی نماهنگ؛ تدوین، طراحی بصری، پوستر و تولید محتوا — بدون واسطه، از ایده تا خروجی نهایی.",
      url: SITE_URL,
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: "IR",
      knowsLanguage: "fa",
      priceRange: "پروژه‌محور",
      sameAs: [
        "https://instagram.com/studio.ayar",
        "https://aparat.com/AyarStudio",
        "https://eitaa.com/AyarStudio",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "استودیو عیار",
      inLanguage: "fa-IR",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${ayandeh.variable} antialiased bg-background text-foreground font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
