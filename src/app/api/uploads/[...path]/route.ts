import {realpath} from "node:fs/promises";
import {Readable} from "node:stream";
import { createReadStream } from "fs";
import { stat, readFile } from "fs/promises";
import { extname, join, resolve, sep } from "path";
import type { NextRequest } from "next/server";

/**
 * /api/uploads/[...path] — لایه‌ی سازگاری با آپلودی‌های هاست
 *
 * فایل‌های رسانه با این اولویت سرو می‌شوند:
 *   ۱) UPLOADS_DIR  — مسیر پوشه‌ی آپلودی‌های موجود روی هاست (مثلاً uploads سایت قبلی)
 *   ۲) public/uploads — پوشه‌ی آپلود داخل خود پروژه
 *   ۳) public/images — نسخه‌ی همراه پروژه (fallback)
 *
 * نکته: rewrite داخل next.config.ts مسیر /uploads/* را به همین route می‌رساند؛
 * بنابراین در کل سایت URL یکسان `/uploads/...` است و منبع فایل شفاف می‌ماند.
 */

export const dynamic = "force-dynamic";

const MIME: Record<string, string> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".bmp": "image/bmp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/x-m4v",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".pdf": "application/pdf",
  ".txt": "text/plain; charset=utf-8",
};

/** پوشه‌های کاندید به ترتیب اولویت */
function candidateDirs(): string[] {
  const dirs: string[] = [];
  if (process.env.UPLOADS_DIR) dirs.push(resolve(process.env.UPLOADS_DIR));
  dirs.push(join(process.cwd(), "public", "uploads"));
  dirs.push(join(process.cwd(), "public", "images"));
  return dirs;
}

export async function GET(
  req: NextRequest,
  ctx: { params: Promise<{ path?: string[] }> },
): Promise<Response> {
  const { path: segments } = await ctx.params;
  const rel = (segments ?? []).join("/");

  if (!rel || rel.includes("\0")) {
    return new Response("Not Found", { status: 404 });
  }

  for (const dir of candidateDirs()) {
    const abs = resolve(dir, rel);
    /* محافظت از پیمایش مسیر (path traversal) */
    if (abs !== dir && !abs.startsWith(dir + sep)) continue;

    const info = await stat(abs).catch(() => null);
    if (!info || !info.isFile()) continue;

    const type = MIME[extname(abs).toLowerCase()];
    if (!type || !(await realpath(abs)).startsWith(await realpath(dir)+sep)) continue;
    const headers: Record<string, string> = {
      "Content-Type": type,"X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; sandbox",
      "Content-Length": String(info.size),
      "Cache-Control": "public, max-age=86400",
    };

    if(type.startsWith("video/")||type.startsWith("audio/")){
      headers["Accept-Ranges"]="bytes";
      const r=req.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
      if(r){
        const start=r[1]?Number(r[1]):Math.max(0,info.size-Number(r[2]));
        const end=r[1]&&r[2]?Math.min(Number(r[2]),info.size-1):info.size-1;
        if(start>end||start>=info.size)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+info.size}});
        headers["Content-Length"]=String(end-start+1);
        headers["Content-Range"]="bytes "+start+"-"+end+"/"+info.size;
        return new Response(Readable.toWeb(createReadStream(abs,{start,end})) as ReadableStream,{status:206,headers})
      }
    }
    /* فایل‌های بزرگ استریم می‌شوند؛ کوچک‌ها یکجا خوانده */
    if (info.size > 8 * 1024 * 1024) {
      const stream = createReadStream(abs);
      return new Response(stream as unknown as ReadableStream, { headers });
    }

    const data = await readFile(abs).catch(() => null);
    if (!data) continue;
    return new Response(new Uint8Array(data), { headers });
  }

  return new Response("Not Found", { status: 404 });
}
