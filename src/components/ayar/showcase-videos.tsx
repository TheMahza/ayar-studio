"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Play, X, Clapperboard, Sparkles, Palette, AudioLines } from "lucide-react";
import { ITEMS, catName, toFa, type AyarItem } from "@/data/ayar";

/**
 * VideoShowcase — بخش نماهنگ؛ پرچم‌دار و مهم‌ترین بخش استودیو.
 * نسخه‌ی بولد سینمایی: تایپوگرافی غول، پرتوهای روبشی، حلقه‌ی نور دور
 * صحنه، براکت‌های دوربین، نوار REC + تایم‌کد زنده، اکولایزر صداگذاری،
 * چیپ‌های ویژگی و CTA دوگانه (سفارش + همه‌ی نماهنگ‌ها).
 */
const VIDEOS: AyarItem[] = ITEMS.filter((i) => i.category === "video-editing");

const CHIPS = [
  { icon: Sparkles, label: "تدوین ریتمیک" },
  { icon: Palette, label: "کالر گریید سینمایی" },
  { icon: AudioLines, label: "صداگذاری اختصاصی" },
  { icon: Clapperboard, label: "موشن و گرافیک" },
];

/** تایم‌کد زنده‌ی دوربین — دکوراتیو (aria-hidden)، ۲۴ فریم‌برثانیه */
function Timecode() {
  const [tc, setTc] = useState("۰۰:۰۰:۰۰");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let f = 0;
    const pad = (n: number) => toFa(String(n).padStart(2, "0"));
    const id = setInterval(() => {
      f += 3; /* ۳ فریم در هر ۱۲۵ms = ۲۴fps */
      const s = Math.floor(f / 24) % 60;
      const m = Math.floor(f / 1440) % 60;
      const h = Math.floor(f / 86400) % 10;
      setTc(`${pad(h)}:${pad(m)}:${pad(s)}`);
    }, 125);
    return () => clearInterval(id);
  }, []);

  return <span className="sc2-tc" aria-hidden>{tc}</span>;
}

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
    <section className="hs-showcase sc2" aria-labelledby="sc-title">
      {/* پس‌زمینه: واترمارک دوبل + اورب‌ها + پرتوهای روبشی + اسکن‌لاین + گرید + گرین */}
      <div className="sc-backdrop" aria-hidden>
        <div className="sc-watermark">نماهنگ</div>
        <div className="sc-watermark sc2-ghost-word">نماهنگ</div>
        <div className="sc-orb sc-orb1" />
        <div className="sc-orb sc-orb2" />
        <div className="sc-orb sc2-orb3" />
        <div className="sc2-beam b1" />
        <div className="sc2-beam b2" />
        <div className="sc-scan" />
        <div className="sc-grid" />
        <div className="sc2-grain" />
      </div>

      <div className="container">
        <div className="hs-label hs-label-center sc2-label">
          <span className="bdot" /> تخصص اصلی استودیو
        </div>
        <h2 className="sc-title sc2-title" id="sc-title">
          <span className="sc2-word">نماهنگ</span>
          <span className="sc2-tail">
            امضای <span className="gg">سینمایی</span> عیار
          </span>
        </h2>
        <p className="sc-sub sc2-sub">
          تدوین ریتمیک، کالر گریید سینمایی و صداگذاری — همین‌جا تماشا کن
        </p>

        {/* چیپ‌های ویژگی */}
        <ul className="sc2-chips">
          {CHIPS.map((c) => (
            <li key={c.label}>
              <c.icon size={13} aria-hidden /> {c.label}
            </li>
          ))}
        </ul>

        {/* صحنه‌ی سینمایی با قاب دوربین */}
        <div className="sc-frame sc2-frame">
          <div className="sc-perf" aria-hidden />
          <div className="sc2-cine">
            <span className="sc2-corner c-tl" aria-hidden />
            <span className="sc2-corner c-tr" aria-hidden />
            <span className="sc2-corner c-bl" aria-hidden />
            <span className="sc2-corner c-br" aria-hidden />

            <div className="sc-stage sc2-stage" role="tabpanel" aria-label={item.title}>
              <div className={`sc2-topbar${playing ? " sc2-fade" : ""}`} aria-hidden>
                <span className="sc2-rec">
                  <i className="sc2-recdot" /> REC
                </span>
                <Timecode />
                <span className="sc2-ar">سینمایی · ۱۶:۹</span>
              </div>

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

                  {/* اکولایزر صداگذاری */}
                  <div className="sc2-eq" aria-hidden>
                    {Array.from({ length: 14 }).map((_, i) => (
                      <i key={i} style={{ "--i": i } as React.CSSProperties} />
                    ))}
                  </div>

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
                        <span className="sc-play-btn sc2-play-btn">
                          <Play size={28} fill="currentColor" aria-hidden />
                          <span className="sc2-playring" aria-hidden />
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
          </div>
          <div className="sc-perf" aria-hidden />
        </div>

        {/* فریم‌های فیلمی — انتخاب پروژه */}
        <div className="sc-strip sc2-strip" role="tablist" aria-label="انتخاب نماهنگ">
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

        {/* CTA دوگانه */}
        <div className="sc2-ctas">
          <Link href="/order" className="ctap">
            <span className="ctashine" />
            <span className="ctaicon">✦</span>
            سفارش نماهنگ
            <span className="ctaarrow">←</span>
          </Link>
          <Link href="/portfolio?cat=video-editing" className="sc2-all">
            همه‌ی نماهنگ‌ها
            <span aria-hidden>←</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
