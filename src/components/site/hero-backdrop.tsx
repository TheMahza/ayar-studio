"use client";

import { useEffect, useMemo, useRef } from "react";

/**
 * پس‌زمینه سینمایی هیرو استودیو عیار — همان hero.php:
 * بوم ذرات طلایی صعودی + گرید پرسپکتیو + اورب‌های نوری + نویز + ستاره‌های چشمک‌زن
 */
export function HeroBackdrop() {
  const cvsRef = useRef<HTMLCanvasElement>(null);

  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        top: `${((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * 100}%`,
        left: `${((Math.sin(i * 78.233 + 5) * 43758.5453) % 1 + 1) % 1 * 100}%`,
        size: `${2 + (((Math.sin(i * 3.7 + 11) * 10000) % 1 + 1) % 1) * 1.5}px`,
        dur: `${2 + (((Math.sin(i * 5.3 + 2) * 10000) % 1 + 1) % 1) * 3}s`,
        del: `${(((Math.sin(i * 9.1 + 7) * 10000) % 1 + 1) % 1) * 4}s`,
      })),
    [],
  );

  useEffect(() => {
    const cvs = cvsRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth <= 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COUNT = isMobile ? 22 : 48;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    let W = 0;
    let H = 0;
    let pts: { x: number; y: number; r: number; life: number; spd: number; a: number }[] = [];
    let raf = 0;
    let heroVisible = true;

    const heroEl = cvs.closest("section");

    const size = () => {
      W = cvs.offsetWidth;
      H = cvs.offsetHeight;
      cvs.width = W * DPR;
      cvs.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };
    const mkPts = () => {
      pts = Array.from({ length: COUNT }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.3,
        life: Math.random(),
        spd: Math.random() * 0.0025 + 0.0008,
        a: Math.random() * 0.45 + 0.08,
      }));
    };

    const draw = () => {
      raf = 0;
      if (!heroVisible || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.life += p.spd;
        if (p.life > 1) {
          p.life = 0;
          p.x = Math.random() * W;
          p.y = H;
        }
        const t = Math.sin(p.life * Math.PI);
        const px = p.x + Math.sin(p.life * 5) * 18;
        const py = p.y - p.life * H * 0.75;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,210,50,${t * p.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    size();
    mkPts();

    if (reduced) {
      draw();
      if (raf) cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    const ensure = setInterval(() => {
      if (heroVisible && !raf && !reduced) raf = requestAnimationFrame(draw);
    }, 400);

    const ro = new ResizeObserver(() => {
      size();
      mkPts();
    });
    if (heroEl) ro.observe(heroEl);

    if (heroEl && "IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          heroVisible = entries[0].isIntersecting && !document.hidden;
        },
        { rootMargin: "100px 0px" },
      );
      obs.observe(heroEl);
    }

    const onVis = () => {
      if (!document.hidden && !raf && !reduced) raf = requestAnimationFrame(draw);
      heroVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(ensure);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
      {/* بوم ذرات */}
      <canvas ref={cvsRef} className="absolute inset-0 h-full! w-full!" />

      {/* گرید پرسپکتیو */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,215,0,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,.04) 1px, transparent 1px)",
          backgroundSize: "70px 70px",
          maskImage: "radial-gradient(ellipse 85% 85% at 50% 50%, black 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 85% at 50% 50%, black 30%, transparent 100%)",
          animation: "gridDrift 30s linear infinite",
        }}
      />

      {/* اورب‌های نوری */}
      <div
        className="absolute -top-1/4 left-1/2 -translate-x-1/2 rounded-full"
        style={{
          width: "min(900px, 130vw)",
          height: "min(900px, 130vw)",
          background: "radial-gradient(circle at 50% 50%, rgba(255,200,0,.13) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute right-[-8%] bottom-[5%] hidden rounded-full md:block"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(255,120,0,.08) 0%, transparent 65%)",
          filter: "blur(80px)",
        }}
      />
      <div
        className="absolute top-[20%] left-[-5%] hidden rounded-full md:block"
        style={{
          width: 350,
          height: 350,
          background: "radial-gradient(circle, rgba(255,215,0,.07) 0%, transparent 65%)",
          filter: "blur(80px)",
        }}
      />

      {/* نویز */}
      <div className="film-noise absolute inset-0 opacity-[.025]" />

      {/* ستاره‌ها */}
      <div className="absolute inset-0">
        {stars.map((s) => (
          <span
            key={s.id}
            className="absolute rounded-full bg-[rgba(255,230,100,.7)]"
            style={{
              width: s.size,
              height: s.size,
              top: s.top,
              left: s.left,
              animation: `starTwinkle ${s.dur} ease-in-out ${s.del} infinite alternate`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
