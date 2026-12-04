"use client";

import { useEffect } from "react";

/**
 * Ripple — موج کلیک روی دکمه‌ها (initMicroInteractions از script.js)
 * delegated listener روی کل صفحه؛ دقیقاً همان keyframe rpl.
 */
export function Ripple() {
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest?.(
        ".ctap,.ctas,.share-btn,.back-circle,.action-btn,.scroll-to-top,.gal-filter,.scroll-btn",
      ) as HTMLElement | null;
      if (!btn) return;

      const r = document.createElement("span");
      const rect = btn.getBoundingClientRect();
      r.className = "rpl-ripple";
      r.style.left = e.clientX - rect.left - 9 + "px";
      r.style.top = e.clientY - rect.top - 9 + "px";
      btn.style.position = "relative";
      btn.style.overflow = "hidden";
      btn.appendChild(r);
      setTimeout(() => r.remove(), 620);
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  return null;
}
