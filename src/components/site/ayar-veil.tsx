"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * پرده‌ی آغازین استودیو عیار — نام «عیار» می‌درخشد،
 * بعد پرده مثل تایم‌لاین بالا می‌رود و سایت آغاز می‌شود.
 */
export function AyarVeil() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1750);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="veil"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink"
          exit={{ yPercent: -100 }}
          transition={{ duration: 0.9, ease: [0.77, 0, 0.18, 1] }}
          aria-hidden
        >
          <motion.span
            className="font-sans text-4xl font-black tracking-[0.08em] text-paper sm:text-5xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.15, times: [0, 0.25, 0.65, 1] }}
          >
            عیار
          </motion.span>
          <motion.span
            className="absolute bottom-10 text-[0.65rem] tracking-[0.35em] text-brass-dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.8, 0.8, 0] }}
            transition={{ duration: 1.15, times: [0, 0.3, 0.65, 1] }}
          >
            STUDIO AYAR
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
