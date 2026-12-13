import { root, settings, allowed } from "@/lib/desk";
import { join } from "node:path";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!/^[a-f0-9]{40}\.(mp4|webm)$/.test(id))
    return new Response(null, { status: 404 });
  const published = Object.values(settings().works).some(
    (p) => !p.hidden && p.clip === "/api/clips/" + id,
  );
  if (!published && !(await allowed()))
    return new Response(null, { status: 404 });
  const path = join(root, id),
    file = await stat(path).catch(() => null);
  if (!file) return new Response(null, { status: 404 });
  const range = req.headers.get("range")?.match(/^bytes=(\d*)-(\d*)$/);
  const start = range
    ? range[1]
      ? Number(range[1])
      : Math.max(0, file.size - Number(range[2]))
    : 0;
  const end =
    range?.[1] && range[2]
      ? Math.min(Number(range[2]), file.size - 1)
      : file.size - 1;
  if (start > end || start >= file.size)
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": "bytes */" + file.size },
    });
  const headers = new Headers({
    "Accept-Ranges": "bytes",
    "Content-Type": id.endsWith("webm") ? "video/webm" : "video/mp4",
    "Content-Length": String(end - start + 1),
    "X-Content-Type-Options": "nosniff",
  });
  if (range)
    headers.set(
      "Content-Range",
      "bytes " + start + "-" + end + "/" + file.size,
    );
  return new Response(
    Readable.toWeb(createReadStream(path, { start, end })) as ReadableStream,
    { headers, status: range ? 206 : 200 },
  );
}
