"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const FINE_QUERY = "(hover: hover) and (pointer: fine)";

const subscribeFine = (cb: () => void) => {
  const mql = window.matchMedia(FINE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

/**
 * نشانگر سفارشی استودیو عیار — نقطه طلایی + حلقه برنجی با حرکت نرم
 * (فقط روی نشانگرهای دقیق؛ روی موبایل غیرفعال است)
 */
export function AyarCursor() {
  const enabled = useSyncExternalStore(
    subscribeFine,
    () => window.matchMedia(FINE_QUERY).matches,
    () => false,
  );
  const [big, setBig] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [enabled, x, y]);

  useEffect(() => {
    if (!enabled) return;
    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      setBig(!!t?.closest("a, button, [data-mag], [data-cursor='big']"));
    };
    window.addEventListener("mouseover", onOver, { passive: true });
    return () => window.removeEventListener("mouseover", onOver);
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* نقطه مرکزی */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-2.5 rounded-full bg-brass-2"
        style={{ x, y, translateX: "-50%", translateY: "-50%", mixBlendMode: "difference" }}
        animate={{ opacity: big ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      {/* حلقه تعقیب‌گر */}
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border border-brass"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: big ? 84 : 40,
          height: big ? 84 : 40,
          borderColor: big ? "var(--paper)" : "var(--brass)",
        }}
        transition={{ duration: 0.3, ease: [0.16, 0.84, 0.32, 1] }}
      />
    </>
  );
}
