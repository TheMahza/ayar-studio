"use client";
import { useState, useRef, useEffect } from "react";
import { Search, Play, ArrowLeft, ArrowRight } from "lucide-react";
import { Frame } from "./cinema";
import type { publishedProjects } from "@/lib/studio-content";
type Works = Awaited<ReturnType<typeof publishedProjects>>;
const fold = (s: string) =>
  s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\s‌]/g, "").toLowerCase();
export function Catalogue({ works }: { works: Works }) {
  const [query, search] = useState("");
  const [group, select] = useState(0);
  const filtered = works.filter(
    (w) =>
      (!group ||
        (group === 3 ? !w.video : w.video && (group === 2) === w.short)) &&
      fold(w.title).includes(fold(query)),
  );
  return (
    <>
      <div className="filters">
        <div>
          {[
            "همه",
            "تدوین ویدیو",
            "ویدیوی کوتاه",
            ...(works.some((w) => !w.video) ? ["تصویر"] : []),
          ].map((name, i) => (
            <button
              key={i}
              aria-pressed={i === group}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <label>
          <Search size={18} />
          <input
            id="search"
            autoComplete="off"
            aria-label="جست‌وجوی آثار"
            placeholder="نام اثر را بنویس…"
            type="search"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <p role="status">
        {filtered.length
          ? filtered.length.toLocaleString("fa-IR") + " اثر"
          : "اثری با این نام پیدا نشد."}
      </p>
      <a className="film-entry" href="/nemahang">
        <Play size={16} />
        تماشای نماهنگ‌ها <ArrowLeft size={17} />
      </a>
      <div className="catalogue">
        {filtered.map((w) => (
          <Frame key={w.id} project={w} />
        ))}
      </div>
    </>
  );
}
export function Screening({ works }: { works: Works }) {
  const [current, choose] = useState(0);
  const w = works[current];
  const player = useRef<HTMLVideoElement>(null),
    rail = useRef<HTMLDivElement>(null),
    auto = useRef(false);
  useEffect(() => {
    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (connection?.saveData) return;
    const ctrl = new AbortController();
    const warm = (id: string, count: number) => {
      for (let n = 0; n < count; n++)
        fetch("/cinema/" + id + "/index" + n + ".ts", {
          cache: "force-cache",
          signal: ctrl.signal,
          priority: "low",
        })
          .then((r) => r.arrayBuffer())
          .catch(() => {});
    };
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            const item = works[idx];
            if (item.hls) warm(item.id, 1);
            io.unobserve(entry.target);
          }
        }),
      { rootMargin: "50px" },
    );
    const job = setTimeout(() => {
      works.slice(0, 3).forEach((item) => {
        if (item.hls) warm(item.id, 3);
      });
      rail.current?.querySelectorAll("a").forEach((a, i) => {
        if (i > 2) io.observe(a);
      });
    }, 400);
    return () => {
      clearTimeout(job);
      ctrl.abort();
      io.disconnect();
    };
  }, [works]);
  useEffect(() => {
    const v = player.current;
    if (!v || !w) return;
    let disposed = false,
      clean = () => {};
    function start() {
      if (auto.current) v?.play().catch(() => {});
    }
    function fallback() {
      if (!disposed && v) {
        v.src = w.media;
        start();
      }
    }
    if (w.hls) {
      const src = "/cinema/" + w.id + "/index.m3u8";
      if (v.canPlayType("application/vnd.apple.mpegurl")) {
        v.src = src;
        v.onerror = () => {
          v.onerror = null;
          fallback();
        };
        start();
      } else
        import("hls.js")
          .then(({ default: Hls }) => {
            if (disposed) return;
            if (!Hls.isSupported()) {
              fallback();
              return;
            }
            const h = new Hls({
              autoStartLoad: false,
              maxBufferLength: 15,
              maxMaxBufferLength: 20,
            });
            clean = () => h.destroy();
            h.on(Hls.Events.ERROR, (_, data) => {
              if (data.fatal) {
                h.destroy();
                fallback();
              }
            });
            h.on(Hls.Events.MANIFEST_PARSED, () => {
              if (auto.current) {
                h.startLoad();
                start();
              } else
                v.onplay = () => {
                  v.onplay = null;
                  h.startLoad();
                };
            });
            h.attachMedia(v);
            h.loadSource(src);
          })
          .catch(fallback);
    } else fallback();
    return () => {
      disposed = true;
      v.onplay = null;
      v.onerror = null;
      clean();
    };
  }, [w]);
  function select(index: number) {
    auto.current = true;
    if (index === current) player.current?.play().catch(() => {});
    else choose(index);
  }

  if (!w) return null;
  return (
    <div className="screening">
      <div>
        <video
          key={w.id}
          controls
          playsInline
          poster={w.poster}
          ref={player}
          data-work={w.id}
          preload="none"
        />
        <div className="studio-heading">
          <a href={"/portfolio/" + w.id}>{w.title} ←</a>
          <div>
            <button
              aria-label="قبلی"
              onClick={() =>
                select((current + works.length - 1) % works.length)
              }
            >
              <ArrowRight />
            </button>
            <button
              aria-label="بعدی"
              onClick={() => select((current + 1) % works.length)}
            >
              <ArrowLeft />
            </button>
          </div>
        </div>
      </div>
      <div ref={rail} className="playlist">
        {works.map((v, i) => (
          <a
            key={v.id}
            data-index={i}
            href={"/portfolio/" + v.id}
            aria-current={i === current}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey) return;
              e.preventDefault();
              select(i);
              if (innerWidth < 800)
                e.currentTarget
                  .closest(".screening")
                  ?.scrollIntoView({ block: "start" });
            }}
          >
            <img
              src={v.poster || "/uploads/logo-mark.png"}
              loading="lazy"
              alt=""
            />
            {v.title}
            <Play size={14} />
          </a>
        ))}
      </div>
    </div>
  );
}
