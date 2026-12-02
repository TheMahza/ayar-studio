"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { driveEmbedUrl, type MusicVideo } from "@/data/videos";

/**
 * پخش‌کننده نماهنگ — همان حس item-detail قالب عیار:
 * پخش داخل سایت از لینک گوگل درایو با قاب طلایی.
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
        className="max-w-[min(96vw,1000px)] gap-0 overflow-hidden rounded-[22px] border-line bg-[#0a0a12] p-0 [&>button]:border-line [&>button]:bg-[#0a0a12] [&>button]:text-[#eeeef0] [&>button]:hover:bg-gold [&>button]:hover:text-black"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <div className="flex items-center gap-3">
            <span className="bdot-pulse inline-block size-1.5 rounded-full bg-gold" aria-hidden />
            <span className="text-[0.7rem] tracking-[0.2em] text-[#b0975a]">عیار — پخش</span>
          </div>
          <DialogTitle className="font-sans text-sm font-bold text-[#efefef] sm:text-base">
            {video.title}
            <span className="mr-2 text-[0.65rem] font-normal text-muted2">
              {video.category} · {video.year}
            </span>
          </DialogTitle>
        </div>

        <div className="relative aspect-video w-full overflow-hidden bg-black">
          {embed ? (
            <iframe
              key={video.id}
              src={embed}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; encrypted-media"
              allowFullScreen
              title={`پخش ${video.title}`}
            />
          ) : (
            <div className="absolute inset-0" role="img" aria-label={`پوستر ${video.title}`}>
              <Image
                src={video.poster}
                alt={`پوستر ${video.title}`}
                fill
                sizes="(max-width: 768px) 100vw, 1000px"
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 z-2 flex flex-col items-center justify-center gap-3 bg-black/60">
                <p className="px-6 text-center font-sans text-sm leading-7 text-muted2">
                  این قصه هنوز به گالری پخش پیوسته است؛ به‌زودی لینک پخشش اینجا می‌نشیند.
                </p>
                <p className="font-mono text-[0.7rem] text-[#b0975a]" dir="ltr">
                  driveUrl → src/data/videos.ts
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-3">
          <p className="text-xs leading-6 text-muted2">{video.tagline}</p>
          <span className="shrink-0 text-[0.65rem] tracking-[0.2em] text-[#b0975a]">{video.duration}</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
