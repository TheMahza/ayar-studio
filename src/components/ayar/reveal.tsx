"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Reveal — پوششِ انیمیشن ورود (initReveal از script.js)
 * .in با IntersectionObserver اضافه می‌شود؛ --d تأخیر ورود.
 */
export function Reveal({
  children,
  className = "",
  delay,
  as: Tag = "div",
  style,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  /** تأخیر ورود (ثانیه) مثل style="--d:.15s" اصلی */
  delay?: number;
  as?: "div" | "section" | "span";
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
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

  const T = Tag as "div";
  return (
    <T
      ref={ref as React.Ref<HTMLDivElement>}
      className={`reveal ${className}`}
      style={{
        ...(delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : {}),
        ...((style as React.CSSProperties) ?? {}),
      }}
      {...(rest as object)}
    >
      {children}
    </T>
  );
}

/** نسخه‌ی pf-reveal برای صفحه‌ی پورتفولیو (همان منطق، کلاس متفاوت) */
export function PfReveal({
  children,
  className = "",
  delay,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`pf-reveal ${className}`}
      style={delay ? ({ "--d": `${delay}s` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
