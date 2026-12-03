"use client";

import { useEffect, useRef, useState } from "react";
import { Hand } from "lucide-react";

/**
 * BeforeAfter — اسلایدر لمسی «قدرت ادیت ما» (index.php بخش baf + initBeforeAfter)
 * Pointer Events + کیبورد + راهنمای «بکش» که فقط یک‌بار پخش می‌شود.
 * عکس «قبل» همان عکسِ «بعد» با فیلتر خاکستری است — دقیقاً مثل placeholder سایت اصلی.
 */
export function BeforeAfter() {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const handleRef = useRef<HTMLDivElement | null>(null);
  const hintRef = useRef<HTMLDivElement | null>(null);
  const secRef = useRef<HTMLElement | null>(null);
  const [pos, setPos] = useState(50);
  const stateRef = useRef({ dragging: false, hintShown: false as boolean | "dismissed" });

  /* reveal خودِ سکشن (initReveal) */
  useEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const slider = sliderRef.current;
    const handle = handleRef.current;
    const hint = hintRef.current;
    if (!slider || !handle) return;

    const setPosClient = (clientX: number) => {
      const rect = slider.getBoundingClientRect();
      let pct = ((clientX - rect.left) / rect.width) * 100;
      pct = Math.max(4, Math.min(96, pct));
      setPos(pct);
      handle.setAttribute("aria-valuenow", String(Math.round(pct)));
    };

    const dismissHint = () => {
      if (!hint || stateRef.current.hintShown === "dismissed") return;
      stateRef.current.hintShown = "dismissed";
      hint.classList.add("hide");
    };

    const onDown = (e: PointerEvent) => {
      stateRef.current.dragging = true;
      slider.setPointerCapture?.(e.pointerId);
      setPosClient(e.clientX);
      dismissHint();
    };
    const onMove = (e: PointerEvent) => {
      if (!stateRef.current.dragging) return;
      setPosClient(e.clientX);
    };
    const onUp = () => {
      stateRef.current.dragging = false;
    };

    slider.addEventListener("pointerdown", onDown);
    slider.addEventListener("pointermove", onMove);
    slider.addEventListener("pointerup", onUp);
    slider.addEventListener("pointercancel", onUp);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        setPos((p) => Math.min(96, p + 3));
        dismissHint();
      }
      if (e.key === "ArrowRight") {
        setPos((p) => Math.max(4, p - 3));
        dismissHint();
      }
    };
    handle.addEventListener("keydown", onKey);

    /* راهنمای «بکش» — فقط وقتی بخش دیده می‌شود، فقط یک‌بار */
    let io: IntersectionObserver | null = null;
    if (hint && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && stateRef.current.hintShown === false) {
              stateRef.current.hintShown = true;
              hint.classList.add("show");
              setTimeout(dismissHint, 4200);
            }
          });
        },
        { threshold: 0.4 },
      );
      io.observe(slider);
    }

    return () => {
      slider.removeEventListener("pointerdown", onDown);
      slider.removeEventListener("pointermove", onMove);
      slider.removeEventListener("pointerup", onUp);
      slider.removeEventListener("pointercancel", onUp);
      handle.removeEventListener("keydown", onKey);
      io?.disconnect();
    };
  }, []);

  return (
    <section className="home-section reveal" ref={secRef as React.Ref<HTMLElement>}>
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> قدرت ادیت ما
        </div>
        <h2 className="hs-title">قبل و بعد از عیار</h2>
        <p className="baf-sub">با انگشتت بکش و ببین یه پروژه چطور متحول میشه</p>

        <div
          className="baf-slider"
          id="bafSlider"
          ref={sliderRef}
          style={{ "--pos": `${pos}%` } as React.CSSProperties}
        >
          { }
          <img
            className="baf-img baf-after"
            src="/images/poster-shabgard.png"
            alt="بعد از ادیت استودیو عیار"
            draggable={false}
          />
          <div className="baf-before-wrap">
            { }
            <img
              className="baf-img baf-before"
              src="/images/poster-shabgard.png"
              alt="قبل از ادیت"
              draggable={false}
            />
          </div>
          <span className="baf-badge baf-badge-before">قبل</span>
          <span className="baf-badge baf-badge-after">بعد</span>
          <div
            className="baf-handle"
            id="bafHandle"
            ref={handleRef}
            tabIndex={0}
            role="slider"
            aria-label="مقایسه‌ی قبل و بعد"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={pos}
          >
            <div className="baf-handle-btn">
              <Hand aria-hidden />
            </div>
          </div>
          <div className="baf-hint" id="bafHint" ref={hintRef}>
            <Hand size={12} aria-hidden /> بکش
          </div>
        </div>
      </div>
    </section>
  );
}
