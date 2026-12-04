"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search, Play, CheckCircle, Loader2 } from "lucide-react";
import { ITEMS, catName, toFa, CATEGORIES } from "@/data/ayar";

/**
 * GalleryGrid — گالری وفادار (gallery.php)
 * جستجو + چیپ‌های فیلتر + Masonry ستونی + شمارنده + اسکلتون اولیه.
 */
const FILTERS: { key: string; label: string }[] = [
  { key: "", label: "همه" },
  { key: "advertising-design", label: "تبلیغاتی" },
  { key: "religious-design", label: "مذهبی" },
  { key: "logo-design", label: "لوگو" },
  { key: "short-video-editing", label: "ویدیو کوتاه" },
];

export function GalleryGrid() {
  const searchParams = useSearchParams();
  const catParam = searchParams.get("cat") ?? "";

  const [q, setQ] = useState("");
  const [catOverride, setCatOverride] = useState<string | null>(null);
  const [lastParam, setLastParam] = useState(catParam);
  const [loaded, setLoaded] = useState(false);

  // نگاشت slug های گالری اصلی به slug های داده‌ی ما
  const mapCat = (c: string) => {
    if (c === "advertising-design") return "ad-design";
    if (c === "religious-design") return "mazhabi-design";
    if (c === "short-video-editing") return "short-video";
    if (c === "logo-design") return "logo-design";
    return c;
  };

  /* با تغییر پارامتر (کلیک کارت دسته از پورتفولیو) فیلتر دنبال می‌کند */
  if (lastParam !== catParam) {
    setLastParam(catParam);
    setCatOverride(null);
  }

  const cat = catOverride ?? mapCat(catParam);

  // اسکلتون اولیه — همان تأخیر بارگذاریِ سایت اصلی
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 450);
    return () => clearTimeout(t);
  }, []);
  const items = useMemo(() => {
    let list = [...ITEMS];
    if (cat) list = list.filter((i) => i.category === cat);
    if (q) list = list.filter((i) => i.title.toLowerCase().includes(q.toLowerCase()));
    return list;
  }, [cat, q]);

  const count = loaded ? `نمایش ${toFa(items.length)} از ${toFa(ITEMS.length)} نمونه‌کار` : "";

  return (
    <>
      <div className="gal-top">
        <div className="gal-top-row">
          <div className="gal-title-mini">
            گالری <span>عیار</span>
          </div>
          <div className="gal-search-wrap">
            <input
              type="text"
              className="gal-search"
              placeholder="جستجو در نمونه‌کارها..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              aria-label="جستجو در نمونه‌کارها"
            />
            <span className="gal-si">
              <Search size={15} aria-hidden />
            </span>
          </div>
        </div>

        <div className="gal-filters">
          {FILTERS.map((f) => {
            const active = cat === mapCat(f.key);
            return (
              <button
                key={f.key}
                type="button"
                className={`gal-filter${active ? " active" : ""}`}
                onClick={() => setCatOverride(mapCat(f.key))}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="gal-count">{count}</div>

      <div className="gallery-grid">
        {!loaded
          ? Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className="gal-sk"
                style={{ height: [210, 150, 260, 180, 230, 160, 195, 240][i % 8] }}
              />
            ))
          : items.length === 0
            ? <div className="gal-empty">نتیجه‌ای یافت نشد</div>
            : items.map((it) => (
                <Link key={it.id} href={`/portfolio/${it.id}`} className="gal-item">
                  {it.mediaType === "video" ? (
                    <div className="vid-wrap">
                      { }
                      <img src={it.mediaUrl} alt={it.title} />
                    </div>
                  ) : (
                    <div className="gal-img-wrap">
                      { }
                      <img className="img-hq" src={it.mediaUrl} alt={it.title} />
                    </div>
                  )}
                  {it.mediaType === "video" && (
                    <span className="gal-play">
                      <Play size={10} fill="currentColor" aria-hidden />
                    </span>
                  )}
                  <div className="gal-overlay">
                    <div className="gal-cat">{catName(it.category)}</div>
                    <div className="gal-ttl">{it.title}</div>
                  </div>
                </Link>
              ))}
      </div>

      {loaded && (
        <div className="gal-end" style={{ display: items.length ? "block" : "none" }}>
          <CheckCircle size={13} aria-hidden /> همه نمونه‌کارها بارگذاری شدند
        </div>
      )}
      {!loaded && (
        <div className="load-more-wrap">
          <div className="load-more-spinner">
            <Loader2 size={14} aria-hidden /> در حال بارگذاری...
          </div>
        </div>
      )}
    </>
  );
}
