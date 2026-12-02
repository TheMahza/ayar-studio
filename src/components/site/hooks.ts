"use client";

import { useEffect, useState } from "react";

/** نورافکن کارت — مختصات موس را در --sx/--sy می‌نویسد تا CSS رادگرادیان بکشد */
export function useSpotlight() {
  return {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--sx", `${e.clientX - r.left}px`);
      el.style.setProperty("--sy", `${e.clientY - r.top}px`);
    },
  };
}

/** تیلت سه‌بعدی ملایم — با متغیرهای --rx/--ry؛ روی لمس و reduced-motion غیرفعال است */
export function useTilt(max = 5) {
  const disabled =
    typeof window !== "undefined" &&
    (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(hover: none)").matches);

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${px * max * 2}deg`);
    el.style.setProperty("--rx", `${-py * max * 2}deg`);
  };
  const onPointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };
  return { onPointerMove, onPointerLeave };
}

/** اسکرول‌اسپای — شناسه‌ی بخشِ در حال نمایش را برمی‌گرداند */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    const visible = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) visible.set(en.target.id, en.intersectionRatio);
          else visible.delete(en.target.id);
        }
        if (visible.size) {
          const best = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0];
          setActive(best);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.2, 0.5, 1] },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, [ids]);

  return active;
}
