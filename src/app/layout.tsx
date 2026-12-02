import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "محمدحنان زارع | Mohammad Hanan Zare — تدوینگر و کارگردان نماهنگ",
  description:
    "محمدحنان زارع — تدوینگر و کارگردان نماهنگ، بنیان‌گذار Studio Ayar و مالک BozPoint با بیش از ۱۵ هزار کاربر. تدوین، طراحی بصری، موشن گرافیک و در حال یادگیری هوش مصنوعی و تحلیل داده.",
  keywords: [
    "محمدحنان زارع",
    "Mohammad Hanan Zare",
    "Studio Ayar",
    "استودیو عیار",
    "BozPoint",
    "نماهنگ",
    "تدوینگر",
    "کارگردان نماهنگ",
    "تدوین ویدیو",
    "موشن گرافیک",
  ],
  authors: [{ name: "محمدحنان زارع" }],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://mohammadhananzare.com/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    title: "محمدحنان زارع — تدوینگر و کارگردان نماهنگ",
    description:
      "بنیان‌گذار Studio Ayar، مالک BozPoint. نماهنگ، تدوین، طراحی بصری و در حال یادگیری AI و Data.",
    siteName: "محمدحنان زارع",
  },
  twitter: {
    card: "summary_large_image",
    title: "محمدحنان زارع — Creative Technologist",
    description: "بنیان‌گذار Studio Ayar، مالک BozPoint با +۱۵,۰۰۰ کاربر.",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "محمدحنان زارع",
  alternateName: "Mohammad Hanan Zare",
  jobTitle: "Creative Technologist — تدوینگر و کارگردان نماهنگ",
  description:
    "بنیان‌گذار Studio Ayar و مالک BozPoint. تدوینگر، طراح، در حال یادگیری هوش مصنوعی و تحلیل داده.",
  founder: [
    { "@type": "Organization", name: "Studio Ayar" },
    { "@type": "Organization", name: "BozPoint" },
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
