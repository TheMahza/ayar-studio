"use client";
import { useState } from "react";
export function Tagline({ lead }: { lead: string }) {
  const [index, show] = useState(0);
  const lines = [
    lead,
    "گاهی یک مکث کوتاه، بیشتر از چند قاب حرف می‌زنه.",
    "اول به قطعه گوش می‌دیم، بعد دنبال تصویرش می‌گردیم.",
    "یک اجرا، دو نگاه؛ از پشت صحنه تا روبه‌روی دوربین.",
    "هر قصه‌ای ریتم خودش رو داره. باهم پیداش می‌کنیم.",
  ];
  return (
    <p className="tagline">
      <i
        aria-hidden
        onAnimationIteration={() => show((n) => (n + 1) % lines.length)}
      />
      <span key={index}>{lines[index]}</span>
    </p>
  );
}
