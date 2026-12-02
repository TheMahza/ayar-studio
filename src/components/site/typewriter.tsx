"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const WORDS = ["قصه را قاب می‌کنم", "تصویر را عیار می‌کنم", "لحظه را ماندگار می‌کنم", "اسکرول را متوقف می‌کنم"];

const RM_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeRM = (cb: () => void) => {
  const mql = window.matchMedia(RM_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeRM,
    () => window.matchMedia(RM_QUERY).matches,
    () => false,
  );

/** تایپ‌رایتر هیرو — همان hero.php */
export function Typewriter() {
  const reduced = useReducedMotion();
  const [text, setText] = useState("");
  const ref = useRef({ wi: 0, ci: 0, del: false });

  useEffect(() => {
    if (reduced) return;
    let timer: ReturnType<typeof setTimeout>;

    const type = () => {
      const { wi, ci, del } = ref.current;
      const w = WORDS[wi];
      if (!del) {
        ref.current.ci += 1;
        setText(w.slice(0, ref.current.ci));
        if (ref.current.ci === w.length) {
          ref.current.del = true;
          timer = setTimeout(type, 2000);
          return;
        }
        timer = setTimeout(type, 85);
      } else {
        ref.current.ci -= 1;
        setText(w.slice(0, ref.current.ci));
        if (ref.current.ci === 0) {
          ref.current.del = false;
          ref.current.wi = (ref.current.wi + 1) % WORDS.length;
          timer = setTimeout(type, 350);
          return;
        }
        timer = setTimeout(type, 42);
      }
    };
    timer = setTimeout(type, 1200);
    return () => clearTimeout(timer);
  }, [reduced]);

  const shown = reduced ? WORDS[0] : text;

  return (
    <span className="gold-shimmer inline-flex min-w-[4px] items-center justify-center whitespace-nowrap">
      {shown}
      {!reduced && <span className="tcursor">|</span>}
    </span>
  );
}
