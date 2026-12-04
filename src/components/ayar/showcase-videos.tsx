"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, X, Clapperboard } from "lucide-react";
import { ITEMS, catName, toFa, type AyarItem } from "@/data/ayar";

/**
 * VideoShowcase — بخش نماهنگ؛ پرچم‌دار خدمات استودیو
 * صحنه‌ی سینمایی تمام‌عرض: پخش مستقیم نماهنگ منتخب + فریم‌های فیلمی برای
 * جابه‌جایی بین پروژه‌ها + واترمارک غول «نماهنگ» + CTA سفارش.
 */
const VIDEOS: AyarItem[] = ITEMS.filter((i) => i.category === "video-editing");

export function VideoShowcase() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const item = VIDEOS[active] ?? VIDEOS[0];
  const isVideo = item.mediaType === "video" && !!item.driveUrl;

  const pick = (i: number) => {
    setActive(i);
    setPlaying(false);
  };

  return (
    <section className="hs-showcase" aria-labelledby="sc-title">
      {/* پس‌زمینه: واترمارک + اورب‌ها + اسکن‌لاین + گرید */}
      <div className="sc-backdrop" aria-hidden>
        <div className="sc-watermark">نماهنگ</div>
        <div className="sc-orb sc-orb1" />
        <div className="sc-orb sc-orb2" />
        <div className="sc-scan" />
        <div className="sc-grid" />
      </div>

      <div className="container">
        <div className="hs-label hs-label-center">
          <span className="bdot" /> نماهنگ‌سازی
        </div>
        <h2 className="sc-title" id="sc-title">
          نماهنگ؛ <span className="gg">امضای سینمایی</span> عیار
        </h2>
        <p className="sc-sub">
          تدوین ریتمیک، کالر گریید سینمایی و صداگذاری — همین‌جا تماشا کن
        </p>

        {/* صحنه‌ی اصلی با فریم فیلمی */}
        <div className="sc-frame">
          <div className="sc-perf" aria-hidden />
          <div className="sc-stage" role="tabpanel" aria-label={item.title}>
            {playing && isVideo ? (
              <>
                <iframe
                  className="sc-embed"
                  src={item.driveUrl}
                  title={item.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                />
                <button
                  type="button"
                  className="sc-stop"
                  onClick={() => setPlaying(false)}
                  aria-label="توقف پخش"
                >
                  <X size={15} aria-hidden />
                </button>
              </>
            ) : (
              <>
                <img className="sc-poster" src={item.mediaUrl} alt={item.title} />
                <div className="sc-veil" aria-hidden />
                <span className="sc-badge">
                  {isVideo ? (
                    <Play size={10} fill="currentColor" aria-hidden />
                  ) : (
                    <Clapperboard size={10} aria-hidden />
                  )}
                  {isVideo ? "نماهنگ کامل" : "پوستر پروژه"}
                </span>
                <div className="sc-meta">
                  <div>
                    <div className="sc-ttl">{item.title}</div>
                    <div className="sc-meta-sub">
                      {catName(item.category)} · {toFa(item.year)}
                    </div>
                  </div>
                  {isVideo ? (
                    <button
                      type="button"
                      className="sc-play"
                      onClick={() => setPlaying(true)}
                      aria-label={`پخش ${item.title}`}
                    >
                      <span className="sc-play-btn">
                        <Play size={26} fill="currentColor" aria-hidden />
                      </span>
                    </button>
                  ) : (
                    <Link href={`/portfolio/${item.id}`} className="sc-ghost">
                      مشاهده پروژه ←
                    </Link>
                  )}
                </div>
              </>
            )}
          </div>
          <div className="sc-perf" aria-hidden />
        </div>

        {/* فریم‌های فیلمی — انتخاب پروژه */}
        <div className="sc-strip" role="tablist" aria-label="انتخاب نماهنگ">
          {VIDEOS.map((v, i) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              className={`sc-thumb${i === active ? " active" : ""}`}
              onClick={() => pick(i)}
            >
              <img src={v.mediaUrl} alt={v.title} loading="lazy" />
              <span className="sc-thumb-info">
                <span className="sc-thumb-ttl">{v.title}</span>
                <span className="sc-thumb-yr">{toFa(v.year)}</span>
              </span>
              {v.mediaType === "video" && v.driveUrl && (
                <span className="sc-thumb-play" aria-hidden>
                  <Play size={9} fill="currentColor" />
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="sc-cta">
          <Link href="/order" className="ctap">
            <span className="ctashine" />
            <span className="ctaicon">✦</span>
            سفارش نماهنگ
            <span className="ctaarrow">←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
