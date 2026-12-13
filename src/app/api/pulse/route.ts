import { db } from "@/lib/desk";
import type { NextRequest } from "next/server";
let count = 0,
  minute = 0;
export async function POST(req: NextRequest) {
  const reject = () => new Response(null, { status: 400 });
  if (
    req.headers.get("sec-fetch-site") !== "same-origin" ||
    Number(req.headers.get("content-length")) > 1200
  )
    return reject();
  const now = Date.now();
  if (now - minute > 60000) {
    minute = now;
    count = 0;
    db()
      .prepare("DELETE FROM visits WHERE stamp<?")
      .run(now - 30 * 86400000);
  }
  if (++count > 3000) return reject();
  const v = await req.json().catch(() => null);
  if (
    !v ||
    ![v.id, v.sid].every(
      (x) => typeof x === "string" && /^[a-f0-9-]{36}$/.test(x),
    ) ||
    !/^\/[a-z0-9/-]{0,120}$/.test(v.path) ||
    !/^\d{0,16}$/.test(v.work) ||
    !Number.isFinite(v.seconds) ||
    !Number.isInteger(v.percent) ||
    v.seconds < 0 ||
    v.seconds > 86400 ||
    v.percent < 0 ||
    v.percent > 100
  )
    return reject();
  db()
    .prepare(
      "INSERT INTO visits VALUES (?,?,?,?,?,?,?) ON CONFLICT(id) DO UPDATE SET seconds=max(seconds,excluded.seconds),percent=max(percent,excluded.percent),stamp=excluded.stamp WHERE sid=excluded.sid",
    )
    .run(v.id, v.sid, v.path, v.work, v.seconds, v.percent, now);
  return new Response(null, { status: 204 });
}
