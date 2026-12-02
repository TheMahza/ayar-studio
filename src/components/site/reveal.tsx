"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";

/** ظهور نرم بخش هنگام ورود به دید */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** برچسب بخش + عنوان + توضیح اختیاری */
export function SectionHead({
  label,
  title,
  desc,
  center,
}: {
  label: string;
  title: ReactNode;
  desc?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "flex flex-col items-center text-center" : ""}>
      <div className={`hs-label ${center ? "mx-auto justify-center" : ""}`}>
        <span className="bdot" />
        {label}
      </div>
      <h2 className="font-sans text-[clamp(1.5rem,3.6vw,2.2rem)] font-bold leading-snug text-[#efefef]">
        {title}
      </h2>
      {desc && (
        <p
          className={`mt-3 max-w-[620px] text-[0.92rem] leading-[1.95] text-[rgba(200,200,215,.62)] ${
            center ? "mx-auto" : ""
          }`}
        >
          {desc}
        </p>
      )}
    </div>
  );
}
