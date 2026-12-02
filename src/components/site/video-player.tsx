"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { driveEmbedUrl, type MusicVideo } from "@/data/videos";

/**
 * پخش‌کننده نماهنگ — پخش داخل سایت از لینک گوگل درایو،
 * با نوارهای لترباکس سینمایی و حالت پوستر تا ثبت لینک.
 */
export function VideoPlayer({
  video,
  open,
  onOpenChange,
}: {
  video: MusicVideo | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const embed = video ? driveEmbedUrl(video.driveUrl) : null;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!video) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        dir="rtl"
        className="max-w-[min(96vw,1100px)] gap-0 overflow-hidden rounded-sm border-line bg-ink-2 p-0 [&>button]:border-line [&>button]:bg-ink-2 [&>button]:text-paper [&>button]:hover:bg-brass [&>button]:hover:text-ink"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="rec-dot inline-block size-2 rounded-full bg-ember" aria-hidden />
            <span className="text-[0.7rem] tracking-[0.25em] text-brass-dim">
              STUDIO AYAR — PLAY
            </span>
          </div>
          <DialogTitle className="font-sans text-sm font-bold text-paper sm:text-base">
            {video.title}
            <span className="mr-2 text-[0.65rem] font-normal text-paper-dim">
              {video.category} · {video.year} · {video.duration}
            </span>
          </DialogTitle>
        </div>

        <div className="letterbox relative aspect-video w-full overflow-hidden bg-[#050506]">
          {embed ? (
            <iframe
              key={video.id}
              src={`${embed}?usp=embedding`}
              className="absolute inset-0 z-[2] h-full w-full"
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
              title={`پخش ${video.title}`}
            />
          ) : (
            <div className="absolute inset-0" role="img" aria-label={`پوستر ${video.title}`}>
              <Image
                src={video.poster}
                alt={`پوستر نماهنگ ${video.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 1100px"
                className="ken-burns object-cover opacity-60"
                priority={false}
              />
              <div className="absolute inset-0 z-[4] flex flex-col items-center justify-center gap-3 bg-ink/60">
                <p className="px-6 text-center font-sans text-sm text-paper-dim">
                  لینک گوگل درایو این نماهنگ هنوز ثبت نشده است.
                </p>
                <p className="text-[0.7rem] text-brass-dim">
                  driveUrl را در src/data/videos.ts قرار دهید
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3">
          <p className="text-xs leading-6 text-paper-dim">{video.tagline}</p>
          <span className="shrink-0 text-[0.65rem] tracking-[0.2em] text-brass-dim">
            {video.duration}
          </span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
