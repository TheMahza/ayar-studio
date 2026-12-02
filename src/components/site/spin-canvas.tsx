"use client";

import { useEffect, useRef } from "react";

/**
 * شیء سه‌بعدی تعاملی استودیو عیار — چندوجهی سیمی قابل چرخش با کشیدن،
 * همان حس نسخه‌ی اصلی: سیم‌های کاغذی، رأس‌های برنجی، چرخش خودکار آرام.
 */
export function SpinCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let running = true;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.max(1, Math.floor(W * dpr));
      canvas.height = Math.max(1, Math.floor(H * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const PHI = (1 + Math.sqrt(5)) / 2;
    const V: { x: number; y: number; z: number }[] = [];
    for (const y of [-1, 1]) for (const z of [-PHI, PHI]) V.push({ x: 0, y, z });
    for (const x of [-1, 1]) for (const y of [-PHI, PHI]) V.push({ x, y, z: 0 });
    for (const x of [-PHI, PHI]) for (const z of [-1, 1]) V.push({ x, y: 0, z });

    const edges: [number, number][] = [];
    for (let i = 0; i < V.length; i++) {
      for (let j = i + 1; j < V.length; j++) {
        const d = Math.hypot(V[i].x - V[j].x, V[i].y - V[j].y, V[i].z - V[j].z);
        if (Math.abs(d - 2) < 1e-6) edges.push([i, j]);
      }
    }

    const rot = { x: 0.55, y: 0.35 };
    const vel = { x: 0.0016, y: 0.006 };
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      vel.y = (e.clientX - lastX) * 0.00045;
      vel.x = (e.clientY - lastY) * 0.00045;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
      canvas.style.cursor = "grab";
    };
    canvas.style.cursor = "grab";
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const unit = Math.min(W, H) * 0.36;

      if (!dragging) {
        // بازگشت آرام به چرخش خودکار + میرایی اینرسی
        vel.x += (0.0009 - vel.x) * 0.02;
        vel.y += (0.0035 - vel.y) * 0.02;
      }
      rot.x += vel.x * (reduced ? 0 : 1);
      rot.y += vel.y * (reduced ? 0 : 1);

      const P = V.map((v) => {
        const cyo = Math.cos(rot.y);
        const syo = Math.sin(rot.y);
        const X = v.x * cyo - v.z * syo;
        let Z = v.x * syo + v.z * cyo;
        const cxo = Math.cos(rot.x);
        const sxo = Math.sin(rot.x);
        const Y = v.y * cxo - Z * sxo;
        Z = v.y * sxo + Z * cxo;
        return { x: X, y: Y, z: Z };
      });

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(242,240,235,0.22)";
      ctx.beginPath();
      for (const [a, b] of edges) {
        ctx.moveTo(cx + P[a].x * unit, cy + P[a].y * unit);
        ctx.lineTo(cx + P[b].x * unit, cy + P[b].y * unit);
      }
      ctx.stroke();

      for (const p of P) {
        const depth = (p.z + 2) / 4; // 0..1 برای عمق
        ctx.fillStyle = `rgba(212,175,120,${0.25 + depth * 0.55})`;
        ctx.beginPath();
        ctx.arc(cx + p.x * unit, cy + p.y * unit, 1.5 + depth * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduced) {
      draw();
      running = false;
      cancelAnimationFrame(raf);
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-label="شیء سه‌بعدی تعاملی استودیو عیار" />;
}
