"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export function Pulse() {
  const path = usePathname();
  useEffect(() => {
    if (
      path.startsWith("/owner") ||
      navigator.doNotTrack === "1" ||
      !crypto.randomUUID
    )
      return;
    let sid = crypto.randomUUID() as string;
    try {
      sid = sessionStorage.ayarVisit || sid;
      sessionStorage.ayarVisit = sid;
    } catch {}
    function metric(work = "") {
      return {
        id: crypto.randomUUID(),
        sid,
        path,
        work,
        seconds: 0,
        percent: 0,
      };
    }
    const page = metric();
    const watching = new Map<
      string,
      ReturnType<typeof metric> & { covered: Set<number> }
    >();
    function send() {
      for (const row of [page, ...watching.values()]) {
        if (row.seconds > 0)
          navigator.sendBeacon(
            "/api/pulse",
            JSON.stringify(row, [
              "id",
              "sid",
              "path",
              "work",
              "seconds",
              "percent",
            ]),
          );
      }
    }
    let previous = performance.now();
    function tick() {
      const now = performance.now(),
        delta = Math.min(1, (now - previous) / 1000);
      previous = now;
      if (document.hidden) return;
      page.seconds += delta;
      const size = document.documentElement.scrollHeight;
      page.percent = Math.max(
        page.percent,
        Math.min(100, Math.round(((scrollY + innerHeight) * 100) / size)),
      );
      for (const video of document.querySelectorAll<HTMLVideoElement>(
        "video[data-work]",
      )) {
        const work = video.dataset.work!;
        if (
          video.paused ||
          video.ended ||
          video.seeking ||
          video.readyState < 3 ||
          !video.duration ||
          !isFinite(video.duration)
        )
          continue;
        let entry = watching.get(work);
        if (!entry) {
          entry = { ...metric(work), covered: new Set<number>() };
          watching.set(work, entry);
        }
        entry.seconds += delta;
        for (
          let i = Math.max(
            0,
            Math.floor((video.currentTime - delta * video.playbackRate) * 4),
          );
          i < Math.floor(video.currentTime * 4);
          i++
        )
          entry.covered.add(i);
        entry.percent = Math.min(
          100,
          Math.round((25 * entry.covered.size) / video.duration),
        );
      }
    }
    const timer = setInterval(tick, 250),
      flush = setInterval(send, 10000);
    function hide() {
      if (document.hidden) send();
      previous = performance.now();
    }
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("pagehide", send);
    return () => {
      send();
      clearInterval(timer);
      clearInterval(flush);
      window.removeEventListener("pagehide", send);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [path]);
  return null;
}
