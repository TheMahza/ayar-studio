"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * HeroCinematic — هیروی وفادارِ hero.php
 * کانواس ذرات + گرید پرسپکتیو + سه اورب + نویز + خطوط پارالاکس + ستاره‌ها +
 * بج اسکن‌دار + لوگو با رینگ‌های چرخان + تایپ‌رایتر + CTA + فلش پایین‌رو.
 */

const WORDS = ["در یاد می‌ماند", "دلت را می‌لرزاند", "ریتم دارد", "قاب‌قاب می‌شود"];

export function HeroCinematic() {
  const pathname = usePathname();
  const cvsRef = useRef<HTMLCanvasElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const twRef = useRef<HTMLSpanElement | null>(null);
  const nextRef = useRef<HTMLDivElement | null>(null);

  /* ── کانواس ذرات + پارالاکس + ستاره‌ها + خطوط (بعد از هر ناوبری دوباره) ── */
  useEffect(() => {
    const heroSection = heroRef.current;
    if (!heroSection) return;
    let heroVisible = true;
    const isMobile = window.innerWidth <= 768;

    const heroObs = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting && !document.hidden;
      },
      { rootMargin: "100px 0px" },
    );
    heroObs.observe(heroSection);
    const onVis = () => {
      if (document.hidden) heroVisible = false;
    };
    document.addEventListener("visibilitychange", onVis);

    /* کانواس ذرات */
    const cvs = cvsRef.current;
    let raf: number | null = null;
    let W = 0;
    let H = 0;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const COUNT = isMobile ? 22 : 48;
    type P = { x: number; y: number; r: number; life: number; spd: number; a: number };
    let pts: P[] = [];

    const ctx = cvs?.getContext("2d") ?? null;
    if (cvs && ctx) {
      const size = () => {
        W = cvs.offsetWidth;
        H = cvs.offsetHeight;
        cvs.width = W * DPR;
        cvs.height = H * DPR;
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      };
      const mkPts = (n: number) => {
        pts = [];
        for (let i = 0; i < n; i++)
          pts.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 1.4 + 0.3,
            life: Math.random(),
            spd: Math.random() * 0.0025 + 0.0008,
            a: Math.random() * 0.45 + 0.08,
          });
      };
      const draw = () => {
        raf = null;
        if (!heroVisible) return;
        ctx.clearRect(0, 0, W, H);
        pts.forEach((p) => {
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
        });
        raf = requestAnimationFrame(draw);
      };
      const ensureLoop = () => {
        if (heroVisible && !raf) raf = requestAnimationFrame(draw);
      };
      const ro = new ResizeObserver(() => {
        size();
        mkPts(COUNT);
      });
      ro.observe(heroSection);
      size();
      mkPts(COUNT);
      raf = requestAnimationFrame(draw);
      const iv = setInterval(ensureLoop, 400);
      return () => {
        clearInterval(iv);
        ro.disconnect();
        if (raf) cancelAnimationFrame(raf);
      };
    }
    return () => {
      heroObs.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [pathname]);

  /* ── ستاره‌ها + خطوط + پارالاکس اسکرول + فلش + تایپ‌رایتر ── */
  useEffect(() => {
    const heroSection = heroRef.current;
    if (!heroSection) return;
    const isMobile = window.innerWidth <= 768;

    /* ستاره‌ها */
    const sc = heroSection.querySelector(".hstars");
    if (sc) {
      const STAR_COUNT = isMobile ? 28 : 80;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < STAR_COUNT; i++) {
        const s = document.createElement("div");
        s.className = "hstar";
        const sz = Math.random() * 1.5 + 0.5;
        s.style.cssText = `width:${sz}px;height:${sz}px;top:${Math.random() * 100}%;left:${Math.random() * 100}%;--dur:${Math.random() * 3 + 2}s;--del:${Math.random() * 4}s`;
        frag.appendChild(s);
      }
      sc.appendChild(frag);
    }

    /* خطوط افق */
    const hl = heroSection.querySelector(".hlines");
    if (hl && !isMobile) {
      const LINE_COUNT = 8;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < LINE_COUNT; i++) {
        const ln = document.createElement("div");
        ln.className = "hline-item";
        ln.style.top = 10 + i * 12 + "%";
        (ln as HTMLElement & { dataset: Record<string, string> }).dataset.speed = (
          i * 0.04 +
          0.02
        ).toFixed(2);
        frag.appendChild(ln);
      }
      hl.appendChild(frag);
    }

    /* پارالاکس اسکرول — فقط دسکتاپ */
    const hc = heroSection.querySelector(".hcontent");
    const hbg = heroSection.querySelector(".hbg");
    const orbEls = hbg ? [...hbg.querySelectorAll<HTMLElement>(".horb")] : [];
    const lineEls = hl ? [...hl.querySelectorAll<HTMLElement>(".hline-item")] : [];
    let heroVisible = true;
    const heroObs = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0].isIntersecting;
      },
      { rootMargin: "100px 0px" },
    );
    heroObs.observe(heroSection);

    let ticking = false;
    let nticking = false;
    const onNext = () => {
      nticking = false;
      nextRef.current?.classList.toggle("hnext-hide", window.scrollY > 40);
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          ticking = false;
          if (!heroVisible) return;
          const y = window.scrollY;
          if (hc) (hc as HTMLElement).style.transform = `translateY(${y * 0.28}px)`;
          orbEls.forEach((o, i) => {
            o.style.transform = `translateY(${y * (0.12 + i * 0.07)}px)`;
          });
          lineEls.forEach((ln) => {
            ln.style.transform = `translateY(${y * parseFloat(ln.dataset.speed || "0")}px)`;
          });
        });
        ticking = true;
      }
      if (!nticking) {
        requestAnimationFrame(onNext);
        nticking = true;
      }
    };

    if (!isMobile) {
      window.addEventListener("scroll", onScroll, { passive: true });
    } else {
      window.addEventListener("scroll", () => {
        if (!nticking) {
          requestAnimationFrame(onNext);
          nticking = true;
        }
      }, { passive: true });
    }

    /* تایپ‌رایتر */
    const tw = twRef.current;
    let wi = 0;
    let ci = 0;
    let del = false;
    let timer: ReturnType<typeof setTimeout>;
    const type = () => {
      if (!tw) return;
      const w = WORDS[wi];
      if (!del) {
        tw.textContent = w.slice(0, ++ci);
        if (ci === w.length) {
          del = true;
          timer = setTimeout(type, 2000);
          return;
        }
        timer = setTimeout(type, 85);
      } else {
        tw.textContent = w.slice(0, --ci);
        if (ci === 0) {
          del = false;
          wi = (wi + 1) % WORDS.length;
          timer = setTimeout(type, 350);
          return;
        }
        timer = setTimeout(type, 42);
      }
    };
    timer = setTimeout(type, 1200);

    return () => {
      window.removeEventListener("scroll", onScroll);
      heroObs.disconnect();
      clearTimeout(timer);
      if (sc) sc.innerHTML = "";
      if (hl) hl.innerHTML = "";
    };
     
  }, [pathname]);

  return (
    <section className="hero-cinematic" id="hero-cinematic" ref={heroRef as React.Ref<HTMLElement>}>
      {/* پس‌زمینه FULL BLEED */}
      <div className="hbg" id="hbg" aria-hidden>
        <canvas id="pcanvas" ref={cvsRef} />
        <div className="hgrid" />
        <div className="horb o1" />
        <div className="horb o2" />
        <div className="horb o3" />
        <div className="hnoise" />
        <div className="hlines" id="hlines" />
        <div className="hstars" id="hstars" />
      </div>

      {/* محتوا مرکزی */}
      <div className="hcontent" id="hcontent">
        <div className="hbadge han" style={{ "--d": "0ms" } as React.CSSProperties}>
          <span className="bdot" />
          <span>سازنده نماهنگ&nbsp;|&nbsp;استودیو عیار</span>
          <span className="bscan" />
        </div>

        <div className="hlogo han" style={{ "--d": "150ms" } as React.CSSProperties} id="hlogo">
          <div className="gring" />
          <div className="gring gr2" />
          { }
          <img src="/uploads/logo-horizontal.png" alt="استودیو عیار" width={290} height={90} />
        </div>

        <h1 className="hname han" style={{ "--d": "300ms" } as React.CSSProperties}>
          محمدحنان <span className="gold-fill">زارع</span>
        </h1>

        <p className="hheadline han" style={{ "--d": "430ms" } as React.CSSProperties}>
          <span className="hline1">نماهنگ می‌سازم که</span>
          <span className="hline2">
            <span id="tw" ref={twRef} />
            <span className="tcursor">|</span>
          </span>
        </p>

        <p className="hsub han" style={{ "--d": "560ms" } as React.CSSProperties}>
          محمدحنان زارع؛ بنیان‌گذار استودیو عیار. نماهنگ می‌سازم، تدوین می‌کنم و طراحی می‌کنم —
          از ایده‌ی اول تا تصویری که در یاد بماند.
        </p>

        <div className="hcta han" style={{ "--d": "600ms" } as React.CSSProperties}>
          <a href="/nemahang" className="ctap">
            <span className="ctashine" />
            <span className="ctaicon">▶</span>
            دیدن نماهنگ‌ها
            <span className="ctaarrow">←</span>
          </a>
          <a href="/order" className="ctas">
            سفارش نماهنگ
          </a>
        </div>
      </div>

      {/* فلش پایین‌رو */}
      <div className="hnext" id="hnext" ref={nextRef} aria-hidden>
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M4 8c4 5 6 8 8 8s4-3 8-8"
            stroke="#ffd700"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
