"use client";

import { useEffect, useRef } from "react";

/**
 * بوم سه‌بعدی سبک برای بخش قهرمان — همان روح نسخه‌ی اصلی استودیو عیار:
 * میدان ذرات طلایی + چندوجهی سیمی، با پارالاکس نرم نسبت به موس.
 */
export function ParticlesCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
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

    /* ---- ذرات ---- */
    const COUNT = reduced ? 260 : 650;
    const parts: { x: number; y: number; z: number; s: number; p: number }[] = [];
    for (let i = 0; i < COUNT; i++) {
      parts.push({
        x: (Math.random() - 0.5) * 26,
        y: (Math.random() - 0.5) * 16,
        z: (Math.random() - 0.5) * 18,
        s: Math.random() * 1.4 + 0.4,
        p: Math.random() * Math.PI * 2,
      });
    }

    /* ---- چندوجهی icosahedron ---- */
    const PHI = (1 + Math.sqrt(5)) / 2;
    const verts: [number, number][] = [];
    for (const y of [-1, 1]) for (const z of [-PHI, PHI]) verts.push([0, y, z]);
    for (const x of [-1, 1]) for (const y of [-PHI, PHI]) verts.push([x, y, 0]);
    for (const x of [-PHI, PHI]) for (const z of [-1, 1]) verts.push([x, 0, z]);
    const V = verts.map((v) => ({ x: v[0], y: v[1], z: v[2] }));

    const ICO_R = 3.1;
    const ICO_POS = { x: 4.5, y: -0.5, z: -2 };
    type Edge = [number, number];
    const edges: Edge[] = [];
    const edgeLen = 2; // فاصله بین رأس‌های مجاور در icosahedron واحد
    for (let i = 0; i < V.length; i++) {
      for (let j = i + 1; j < V.length; j++) {
        const d = Math.hypot(V[i].x - V[j].x, V[i].y - V[j].y, V[i].z - V[j].z);
        if (Math.abs(d - edgeLen) < 1e-6) edges.push([i, j]);
      }
    }

    const FOV = 14;

    const rot = { x: 0.6, y: 0.2 };
    const cam = { x: 0, y: 0 };
    let mx = 0;
    let my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", onMouse, { passive: true });

    const project = (
      x: number,
      y: number,
      z: number,
    ): { x: number; y: number; scale: number } => {
      // چرخش Y سپس X
      const cy = Math.cos(rot.y);
      const sy = Math.sin(rot.y);
      let X = x * cy - z * sy;
      let Z = x * sy + z * cy;
      const cx = Math.cos(rot.x);
      const sx = Math.sin(rot.x);
      let Y = y * cx - Z * sx;
      Z = y * sx + Z * cx;
      Z += FOV;
      const scale = Z > 0.1 ? FOV / Z : 0;
      return { x: X * scale, y: Y * scale, scale };
    };

    let t = 0;
    const draw = () => {
      if (!running) return;
      t += 0.016;
      ctx.clearRect(0, 0, W, H);

      cam.x += (mx * 1.2 - cam.x) * 0.03;
      cam.y += (-my * 0.8 - cam.y) * 0.03;
      rot.y += 0.0009;
      rot.x += 0.0003;

      const cx = W / 2;
      const cy = H / 2;
      const unit = Math.min(W, H) / 10;

      /* ذرات طلایی */
      for (const p of parts) {
        const pr = project(p.x, p.y, p.z);
        const px = cx + pr.x * unit + cam.x * 18;
        const py = cy + pr.y * unit + cam.y * 14;
        if (px < -20 || px > W + 20 || py < -20 || py > H + 20) continue;
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 0.9 + p.p));
        const size = p.s * pr.scale * 1.15;
        if (size < 0.3) continue;
        ctx.globalAlpha = Math.min(0.75, tw * 0.62);
        ctx.fillStyle = "#d4af78";
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }

      /* چندوجهی سیمی */
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "rgba(242,240,235,0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [a, b] of edges) {
        const A = project(
          V[a].x * ICO_R + ICO_POS.x,
          V[a].y * ICO_R + ICO_POS.y,
          V[a].z * ICO_R + ICO_POS.z,
        );
        const B = project(
          V[b].x * ICO_R + ICO_POS.x,
          V[b].y * ICO_R + ICO_POS.y,
          V[b].z * ICO_R + ICO_POS.z,
        );
        ctx.moveTo(cx + A.x * unit + cam.x * 18, cy + A.y * unit + cam.y * 14);
        ctx.lineTo(cx + B.x * unit + cam.x * 18, cy + B.y * unit + cam.y * 14);
      }
      ctx.stroke();

      /* نقاط رأس برنجی */
      for (const v of V) {
        const P = project(v.x * ICO_R + ICO_POS.x, v.y * ICO_R + ICO_POS.y, v.z * ICO_R + ICO_POS.z);
        ctx.fillStyle = "rgba(212,175,120,0.5)";
        ctx.beginPath();
        ctx.arc(cx + P.x * unit + cam.x * 18, cy + P.y * unit + cam.y * 14, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    /* محو شدن تدریجی ورود */
    canvas.style.opacity = "0";
    canvas.style.transition = "opacity 1.6s cubic-bezier(.16,.84,.32,1)";
    requestAnimationFrame(() => {
      canvas.style.opacity = "1";
    });

    const onVis = () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!reduced) {
        running = true;
        raf = requestAnimationFrame(draw);
      }
    };
    document.addEventListener("visibilitychange", onVis);

    if (reduced) {
      draw();
      running = false;
      cancelAnimationFrame(raf);
      canvas.style.opacity = "1";
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
