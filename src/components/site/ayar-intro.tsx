"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/** شبه‌تصادفی قطعی — تا SSR و کلاینت یکسان رندر کنند (بدون خطای hydration) */
const seeded = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
};

/**
 * اینترو استودیو عیار — همان intro.php قالب:
 * لوگوی عیار با درخشش، ذرات طلایی شناور، خط طلایی زیر لوگو
 * و زیرنویس «استودیو خلق تصویر ماندگار».
 */
export function AyarIntro() {
  const [show, setShow] = useState(true);

  const particles = Array.from({ length: 16 }, (_, i) => ({
    id: i,
    x: `${46 + seeded(i, 1) * 8}%`,
    y: `${44 + seeded(i, 2) * 12}%`,
    tx: `${(seeded(i, 3) - 0.5) * 160}px`,
    ty: `${-30 - seeded(i, 4) * 60}px`,
    s: `${2 + seeded(i, 5) * 2}px`,
    dur: `${1.8 + seeded(i, 6) * 1.2}s`,
    del: `${seeded(i, 7) * 0.6}s`,
  }));

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setShow(false), reduced ? 50 : 1950);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="io"
          className="fixed inset-0 z-[999999] flex items-center justify-center overflow-hidden"
          style={{ background: "radial-gradient(circle at 50% 45%, #141414 0%, #000 70%)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          aria-hidden
        >
          {/* هاله طلایی */}
          <motion.div
            className="pointer-events-none absolute rounded-full"
            style={{
              width: "min(70vw, 480px)",
              height: "min(70vw, 480px)",
              background:
                "radial-gradient(circle, rgba(255,180,0,.16) 0%, rgba(255,120,0,.05) 45%, rgba(0,0,0,0) 72%)",
              animation: "ioGlow 2.2s ease-out forwards",
            }}
          />

          {/* ذرات طلایی */}
          <div className="pointer-events-none absolute inset-0">
            {particles.map((p) => (
              <span
                key={p.id}
                className="absolute rounded-full bg-[#ffd042]"
                style={{
                  width: p.s,
                  height: p.s,
                  left: p.x,
                  top: p.y,
                  boxShadow: "0 0 6px 1px rgba(255,180,0,.55)",
                  opacity: 0,
                  // @ts-expect-error CSS custom props
                  "--tx": p.tx,
                  "--ty": p.ty,
                  animation: `ioFloat ${p.dur} ease-out ${p.del} forwards`,
                }}
              />
            ))}
          </div>

          <div className="relative flex flex-col items-center text-center">
            <div
              className="relative flex items-center justify-center overflow-hidden rounded-[20%]"
              style={{
                width: "min(34vw, 128px)",
                height: "min(34vw, 128px)",
                opacity: 0,
                transform: "scale(.82)",
                animation: "ioLogoIn .75s cubic-bezier(.16,1,.3,1) .1s forwards",
              }}
            >
              <span className="ayar-logo-text font-sans text-4xl font-black">عیار</span>
              <span
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(115deg, transparent 30%, rgba(255,255,255,.35) 48%, transparent 62%)",
                  transform: "translateX(-120%)",
                  opacity: 0,
                  animation: "ioShine .9s ease-out .55s forwards",
                }}
              />
            </div>

            <div className="mt-4 h-px w-[140px] overflow-hidden bg-[rgba(255,215,0,.15)]">
              <span
                className="block h-full w-0"
                style={{
                  background: "linear-gradient(90deg, transparent, #ffd700, transparent)",
                  animation: "ioLine .6s ease-out .5s forwards",
                }}
              />
            </div>

            <div
              className="mt-3 text-xs tracking-[0.05em] text-[#b0975a]"
              style={{ opacity: 0, transform: "translateY(6px)", animation: "ioSubIn .55s ease-out .75s forwards" }}
            >
              جایی که تصویر به عیارِ طلا می‌رسد
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
