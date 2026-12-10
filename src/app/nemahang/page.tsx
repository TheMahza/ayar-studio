import type { Metadata } from "next";
import Link from "next/link";
import { Music, ArrowLeft, Play } from "lucide-react";
import { ITEMS, toFa } from "@/data/ayar";
import { Reveal } from "@/components/ayar/reveal";

/** صفحه‌ی نماهنگ‌ها — بازسازی وفادارِ nemahang.php (رندر سمت سرور برای سئو) */

export const metadata: Metadata = {
  title: "نماهنگ‌ها | محمدحنان زارع",
  description:
    "مجموعه نماهنگ‌های محمدحنان زارع، سازنده نماهنگ و بنیان‌گذار استودیو عیار. مشاهده کارها و سفارش نماهنگ.",
  alternates: { canonical: "/nemahang" },
  openGraph: {
    title: "نماهنگ‌ها | محمدحنان زارع — استودیو عیار",
    description: "مجموعه نماهنگ‌های محمدحنان زارع، سازنده نماهنگ.",
    type: "website",
  },
};

const NEMAHANGS = ITEMS.filter((i) => i.category === "nemahang");

export default function NemahangPage() {
  const total = NEMAHANGS.length;

  return (
    <>
      <div className="page-hero-banner nm-hero">
        <div className="phb-orb phb-o1" />
        <div className="phb-orb phb-o2" />
        <div className="phb-grid" />
        <div className="container phb-inner">
          <div className="phb-badge">
            <span className="bdot" />
            محمدحنان زارع
          </div>
          <h1 className="phb-title">
            <span className="gold-grad">نماهنگ‌ها</span>
          </h1>
          <p className="phb-sub">
            تصویر، صدا و ریتم — کنار هم. همه‌ی نماهنگ‌هایی که در استودیو عیار ساخته شده‌اند.
          </p>
          {total > 0 && <span className="nm-count">{toFa(total)} اثر</span>}
        </div>
      </div>

      <main className="container" style={{ marginTop: "1rem" }}>
        {total > 0 ? (
          <div className="nm-grid">
            {NEMAHANGS.map((it, i) => (
              <Reveal
                key={it.id}
                className={`nm-card${i === 0 ? " nm-card--wide" : ""}`}
                delay={Math.min(i * 0.06, 0.3)}
              >
                <Link href={`/portfolio/${it.id}`} className="nm-card-link">
                                    <img
                    src={it.mediaUrl}
                    alt={it.title}
                    loading={i < 3 ? "eager" : "lazy"}
                  />
                  <span className="nm-play" aria-hidden>
                    <Play size={18} strokeWidth={0} fill="currentColor" />
                  </span>
                  <div className="nm-card-info">
                    <h2 className="nm-card-title">{it.title}</h2>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="nm-grid" style={{ gridTemplateColumns: "1fr" }}>
            <div className="nm-empty">
              هنوز نماهنگی در این بخش ثبت نشده است.
              <br />
              به‌زودی مجموعه نماهنگ‌های تازه اینجا نمایش داده می‌شود.
            </div>
          </div>
        )}
      </main>

      <div className="cta-banner-row">
        <div className="container">
          <div className="cta-banner">
            <div className="ctab-orb" />
            <span className="ctab-title">نماهنگ بعدی، مال تو باشد</span>
            <Link href="/order" className="ctap">
              سفارش نماهنگ
              <ArrowLeft className="ctaarrow" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
