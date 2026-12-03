"use client";

import { useEffect } from "react";

/**
 * ScrollProgress — نوار پیشرفت + حالت scrolled هدر
 * (initScrollProgress از script.js — rAF throttled)
 */
export function ScrollProgress() {
  useEffect(() => {
    const bar = document.getElementById("scroll-progress");
    const hdr = document.querySelector("header.site-header");

    let ticking = false;
    const update = () => {
      ticking = false;
      if (bar) {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = h > 0 ? (window.scrollY / h) * 100 + "%" : "0%";
      }
      hdr?.classList.toggle("scrolled", window.scrollY > 30);
    };
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div id="scroll-progress" aria-hidden />;
}
