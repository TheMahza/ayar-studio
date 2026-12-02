"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { ChevronsLeftRight, Hand } from "lucide-react";

/**
 * اسلایدر قبل/بعد — همان baf-slider قالب استودیو عیار:
 * «قدرت ادیت من» — با انگشت بکش و ببین یک قاب چطور متحول می‌شود.
 */
export function BeforeAfter({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const [hint, setHint] = useState<"show" | "hide" | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const update = useCallback((clientX: number) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // RTL: از سمت راست محاسبه می‌شود
    const p = ((r.right - clientX) / r.width) * 100;
    setPos(Math.min(96, Math.max(4, p)));
  }, []);

  const onDown = (e: React.PointerEvent) => {
    dragging.current = true;
    setHint("hide");
    update(e.clientX);
    try {
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    } catch {
      /* POINTER ID رخ می‌دهد — بی‌اهمیت است NotFoundError در برخی مرورگرها */
    }
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    update(e.clientX);
  };
  const onUp = () => {
    dragging.current = false;
  };

  return (
    <div
      ref={ref}
      className="relative aspect-[16/10] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[22px] border border-line bg-[#0a0a10] select-none max-[720px]:aspect-[4/5]"
      style={{ ["--pos" as string]: `${pos}%` }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      role="slider"
      aria-label="مقایسه‌ی قبل و بعد"
      aria-valuemin={4}
      aria-valuemax={96}
      aria-valuenow={Math.round(pos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.min(96, p + 4));
        if (e.key === "ArrowRight") setPos((p) => Math.max(4, p - 4));
      }}
    >
      {/* بعد — تصویر کامل زیر */}
      <Image
        src={after}
        alt="بعد از ادیت"
        fill
        sizes="(max-width: 720px) 100vw, 900px"
        className="object-cover"
        draggable={false}
        priority={false}
      />
      {/* قبل — کلیپ‌شده تا --pos از راست */}
      <div
        className="absolute inset-0"
        style={{ clipPath: "inset(0 calc(100% - var(--pos)) 0 0)" }}
      >
        <Image
          src={before}
          alt="قبل از ادیت"
          fill
          sizes="(max-width: 720px) 100vw, 900px"
          className="object-cover"
          style={{ filter: "grayscale(.65) brightness(.72) contrast(.92) saturate(.55)" }}
          draggable={false}
        />
      </div>

      <span className="absolute top-3.5 left-3.5 z-2 rounded-full border border-[rgba(255,215,0,.25)] bg-[rgba(8,8,14,.72)] px-3 py-1 text-[0.68rem] font-semibold text-[#ffd700] backdrop-blur-sm">
        قبل
      </span>
      <span className="absolute top-3.5 right-3.5 z-2 rounded-full border border-[rgba(255,215,0,.25)] bg-[rgba(8,8,14,.72)] px-3 py-1 text-[0.68rem] font-semibold text-[#ffd700] backdrop-blur-sm">
        بعد
      </span>

      {/* دستگیره طلایی */}
      <div
        className="absolute top-0 bottom-0 z-3 w-[3px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[rgba(255,215,0,.9)] to-transparent"
        style={{ left: "var(--pos)" }}
      >
        <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd700] to-[#ff9a00] text-black shadow-[0_4px_18px_rgba(255,215,0,.35),0_2px_8px_rgba(0,0,0,.4)] ring-2 ring-black/15">
          <ChevronsLeftRight className="size-4" />
        </div>
      </div>

      {/* راهنمای بکش */}
      {hint !== "hide" && (
        <div className="absolute bottom-3.5 left-1/2 z-2 flex -translate-x-1/2 items-center gap-1.5 rounded-full border border-[rgba(255,215,0,.2)] bg-[rgba(8,8,14,.75)] px-3.5 py-1.5 text-[0.72rem] text-white backdrop-blur-sm">
          <Hand className="size-3" />
          بکش
        </div>
      )}
    </div>
  );
}
