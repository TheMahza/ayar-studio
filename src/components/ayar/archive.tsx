"use client";
import { useState } from "react";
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
  if (!w) return null;
  return (
    <div className="screening">
      <div>
        <video
          key={w.id}
          controls
          playsInline
          poster={w.poster}
          src={w.media}
          preload="metadata"
        />
        <div className="studio-heading">
          <a href={"/portfolio/" + w.id}>{w.title} ←</a>
          <div>
            <button
              aria-label="قبلی"
              onClick={() =>
                choose((current + works.length - 1) % works.length)
              }
            >
              <ArrowRight />
            </button>
            <button
              aria-label="بعدی"
              onClick={() => choose((current + 1) % works.length)}
            >
              <ArrowLeft />
            </button>
          </div>
        </div>
      </div>
      <div className="playlist">
        {works.map((v, i) => (
          <a
            key={v.id}
            href={"/portfolio/" + v.id}
            aria-current={i === current}
            onClick={(e) => {
              if (e.ctrlKey || e.metaKey) return;
              e.preventDefault();
              choose(i);
              if (innerWidth < 800)
                e.currentTarget
                  .closest(".screening")
                  ?.scrollIntoView({ block: "start" });
            }}
          >
            <img src={v.poster} loading="lazy" alt="" />
            {v.title}
            <Play size={14} />
          </a>
        ))}
      </div>
    </div>
  );
}
