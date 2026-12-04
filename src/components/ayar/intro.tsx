"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * SiteIntro — اینتروی لوگو (intro.php)
 * هر بار رفرش یا ناوبری داخلی اجرا می‌شود — دقیقاً مثل سایت اصلی.
 * ذرات با DOM (مثل اصل)، خروج با تایمر ۱.۶۵ ثانیه + سقف ۳ ثانیه.
 */
export function SiteIntro() {
  const pathname = usePathname();
  const [show, setShow] = useState(true);
  const [prevPath, setPrevPath] = useState(pathname);
  const ioRef = useRef<HTMLDivElement | null>(null);
  const partRef = useRef<HTMLDivElement | null>(null);

  /* با تغییر مسیر، اینترو دوباره نمایش داده می‌شود (رفتار MPA اصلی) */
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setShow(true);
  }

  useEffect(() => {
    const io = ioRef.current;
    const particles = partRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced || !io || !particles) {
      const id = setTimeout(() => setShow(false), 0);
      return () => clearTimeout(id);
    }

    document.body.classList.add("intro-running");
    const blurEl = document.getElementById("i-blur");
    blurEl?.classList.add("active");

    /* ذرات — ۱۶ دسکتاپ / ۸ موبایل (مثل اصل: append با DOM) */
    const isSmall = window.innerWidth < 600;
    const COUNT = isSmall ? 8 : 16;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < COUNT; i++) {
      const p = document.createElement("span");
      p.className = "io-p";
      const angle = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * 60;
      p.style.setProperty("--x", 46 + Math.random() * 8 + "%");
      p.style.setProperty("--y", 44 + Math.random() * 12 + "%");
      p.style.setProperty("--tx", Math.cos(angle) * dist + "px");
      p.style.setProperty("--ty", Math.sin(angle) * dist - 20 + "px");
      p.style.setProperty("--s", 2 + Math.random() * 2 + "px");
      p.style.setProperty("--dur", 1.8 + Math.random() * 1.2 + "s");
      p.style.setProperty("--del", Math.random() * 0.6 + "s");
      frag.appendChild(p);
    }
    particles.appendChild(frag);

    let done = false;
    const showSite = () => {
      if (done) return;
      done = true;
      if (revealTimer) clearTimeout(revealTimer);
      if (hardTimer) clearTimeout(hardTimer);
      io.style.opacity = "0";
      setTimeout(() => blurEl?.classList.add("clear"), 100);
      setTimeout(() => {
        document.body.classList.remove("intro-running");
        setShow(false);
      }, 800);
    };
    let revealTimer: ReturnType<typeof setTimeout> | undefined;
    let hardTimer: ReturnType<typeof setTimeout> | undefined;
    revealTimer = setTimeout(showSite, 1650);
    hardTimer = setTimeout(showSite, 3000);

    return () => {
      if (revealTimer) clearTimeout(revealTimer);
      if (hardTimer) clearTimeout(hardTimer);
      particles.innerHTML = "";
      document.body.classList.remove("intro-running");
    };
  }, [pathname]);

  if (!show) return null;

  return (
    <>
      <div id="i-blur" aria-hidden />
      <div id="io" ref={ioRef} aria-hidden>
        <div className="io-glow" />
        <div className="io-particles" ref={partRef} />
        <div className="io-content">
          <div className="io-logo-wrap">
            <img src="/uploads/logo-mark.png" alt="استودیو عیار" className="io-logo-img" />
            <span className="io-shine" />
          </div>
          <div className="io-line">
            <span />
          </div>
          <div className="io-sub">استودیو خلق تصویر ماندگار</div>
        </div>
      </div>
    </>
  );
}
