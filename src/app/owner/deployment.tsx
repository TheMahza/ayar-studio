"use client";

import { useEffect, useState } from "react";

const endpoint = "/api/owner/deploy";
const messages = {
  unavailable: "انتشار دستی هنوز روی هاست فعال نشده است.",
  idle: "آمادهٔ بررسی نسخهٔ منتشرشده در GitHub.",
  running: "در حال بررسی و انتشار. ممکن است سایت برای چند لحظه دوباره راه‌اندازی شود.",
  complete: "بررسی پایان یافت. شناسهٔ زیر نسخهٔ فعال سایت است.",
  failed: "انتشار کامل نشد. گزارش هاست را بررسی کن.",
  interrupted: "اجرای قبلی قطع شد. می‌توانی دوباره تلاش کنی.",
};
type State = { status: keyof typeof messages; version?: string };

export function Deployment() {
  const [state, setState] = useState<State>();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function refresh() {
      try {
        const response = await fetch(endpoint, { cache: "no-store" });
        if (response.status === 403) {
          if (active) setMessage("برای دیدن وضعیت انتشار، دوباره وارد پنل شو.");
          return;
        }
        if (!response.ok) throw new Error();
        const next: State = await response.json();
        if (!active) return;
        setMessage("");
        setState(next);
        if (next.status === "running") timer = setTimeout(refresh, 4000);
      } catch {
        if (!active) return;
        setMessage("ارتباط با هاست برقرار نشد. وضعیت دوباره بررسی می‌شود.");
        timer = setTimeout(refresh, 6000);
      }
    }
    const first = setTimeout(refresh, state?.status === "running" ? 3500 : 0);
    return () => {
      active = false;
      clearTimeout(first);
      clearTimeout(timer);
    };
  }, [state?.status]);

  async function deploy() {
    setSubmitting(true);
    setMessage("");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "X-AYAR-Owner": "1" },
      });
      if (!response.ok) {
        if (response.status === 403) throw new Error("دوباره وارد پنل شو.");
        if (response.status === 429) throw new Error("چند ثانیه صبر کن و دوباره وضعیت را بررسی کن.");
        throw new Error("هاست نتوانست انتشار را شروع کند.");
      }
      setState((previous) => ({ ...previous, status: "running" }));
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "درخواست انتشار کامل نشد.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="panel" aria-label="انتشار سایت">
      <p>با این دکمه، اسکریپت هاست آخرین نسخهٔ آماده در GitHub را بررسی می‌کند.</p>
      {state?.version && <p>نسخهٔ فعال <code dir="ltr">{state.version}</code></p>}
      <p role="status">{message || (state ? messages[state.status] : "در حال خواندن وضعیت هاست…")}</p>
      <button
        className="primary"
        disabled={!state || state.status === "unavailable" || state.status === "running" || submitting}
        onClick={deploy}
      >
        {submitting ? "در حال ارسال درخواست…" : "به‌روزرسانی سایت"}
      </button>
    </section>
  );
}
