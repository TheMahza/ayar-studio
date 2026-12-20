"use client";
import { useRef, useState, type RefObject } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
} from "lucide-react";
const stamp = (time: number) =>
  [Math.floor(time / 60), Math.floor(time % 60)]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
export function Player({
  id,
  title,
  poster,
  src,
  external,
}: {
  id: string;
  title: string;
  poster?: string;
  src?: string;
  external?: RefObject<HTMLVideoElement | null>;
}) {
  const local = useRef<HTMLVideoElement>(null),
    v = external || local;
  const [enhance] = useState(true),
    [playing, run] = useState(false),
    [time, seek] = useState(0),
    [total, duration] = useState(0),
    [mute, silence] = useState(false),
    [rate, speed] = useState(1),
    [error, fail] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  function toggle() {
    const el = v.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
        el.controls = true;
      });
    } else el.pause();
  }
  function jump(n: number) {
    const el = v.current;
    if (el && total) el.currentTime = Math.min(total, Math.max(0, n));
  }
  function full() {
    const el = v.current as HTMLVideoElement & {
      webkitEnterFullscreen?: () => void;
    };
    if (document.fullscreenElement) document.exitFullscreen();
    else if (wrap.current?.requestFullscreen)
      wrap.current
        .requestFullscreen()
        .catch(() => el.webkitEnterFullscreen?.());
    else el.webkitEnterFullscreen?.();
  }
  function toggleMute() {
    const el = v.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    silence(next);
  }
  function cycleRate() {
    const next = rate >= 2 ? 1 : rate + 0.25;
    const el = v.current;
    if (el) el.playbackRate = next;
    speed(next);
  }
  return (
    <div
      ref={wrap}
      className={"ayar-player " + (playing ? "running" : "stopped")}
      role="group"
      aria-label={title}
      onKeyDown={(e) => {
        if ((e.target as HTMLElement).tagName === "INPUT") return;
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          jump(time + (e.key === "ArrowRight" ? 5 : -5));
        }
      }}
    >
      <video
        ref={v}
        className={external ? "screen-video" : "project-media"}
        data-work={id}
        src={src}
        poster={poster}
        controls={!enhance}
        playsInline
        preload={external ? "none" : "metadata"}
        onClick={enhance ? toggle : undefined}
        onTimeUpdate={(e) => seek(e.currentTarget.currentTime)}
        onDurationChange={(e) =>
          duration(
            Number.isFinite(e.currentTarget.duration)
              ? e.currentTarget.duration
              : 0,
          )
        }
        onPlay={() => {
          run(true);
          fail(false);
        }}
        onPause={() => run(false)}
        onEnded={() => run(false)}
        onError={() => fail(true)}
        onCanPlay={() => fail(false)}
        onVolumeChange={(e) => silence(e.currentTarget.muted)}
      />
      {enhance && (
        <>
          {!playing && !error && (
            <button
              className="start-film"
              aria-label="شروع پخش"
              onClick={toggle}
            >
              <Play fill="currentColor" />
            </button>
          )}
          {error && (
            <p role="status">
              ویدیو در دسترس نیست.{" "}
              <a href={src || "/portfolio/" + id}>باز کردن اثر</a>
            </p>
          )}
          <div className="transport" dir="ltr">
            <input
              aria-label="موقعیت پخش"
              type="range"
              min="0"
              max={total || 1}
              step=".1"
              value={time}
              onChange={(e) => jump(+e.target.value)}
              style={{
                background:
                  "linear-gradient(90deg,#ebbd73 " +
                  (total ? (time / total) * 100 : 0) +
                  "%,#ffffff45 0)",
              }}
            />
            <button aria-label={playing ? "مکث" : "پخش"} onClick={toggle}>
              {playing ? <Pause /> : <Play />}
            </button>
            <button aria-label="ده ثانیه عقب" onClick={() => jump(time - 10)}>
              <RotateCcw />
            </button>
            <button
              aria-label={mute ? "فعال کردن صدا" : "بی‌صدا"}
              onClick={toggleMute}
            >
              {mute ? <VolumeX /> : <Volume2 />}
            </button>
            <span>
              {stamp(time)} / {stamp(total)}
            </span>
            <button
              aria-label="سرعت پخش"
              onClick={cycleRate}
            >
              {rate}×
            </button>
            <button aria-label="تمام‌صفحه" onClick={full}>
              <Maximize />
            </button>
          </div>
        </>
      )}
    </div>
  );
}