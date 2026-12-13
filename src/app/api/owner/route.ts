import { writeFile, unlink } from "node:fs/promises";
import { join } from "node:path";
import { root } from "@/lib/desk";
import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { randomBytes, timingSafeEqual } from "node:crypto";
import sharp from "sharp";
import { db, allowed, password, digest, settings } from "@/lib/desk";
let attempts: number[] = [];
const no = (status = 400) => Response.json({ ok: false }, { status });
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (
    !origin ||
    !/^https?:\/\//.test(origin) ||
    new URL(origin).host !== req.headers.get("host") ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    return no(403);

  const action = req.nextUrl.searchParams.get("do");
  const size = Number(req.headers.get("content-length"));
  if (size > (action === "clip" ? 536870912 : 12000000)) return no(413);
  const jar = await cookies();
  if (action === "login") {
    const now = Date.now();
    attempts = attempts.filter((t) => now - t < 60000);
    if (attempts.length >= 8) return no(429);
    const key = password();
    if (
      !key ||
      !timingSafeEqual(
        Buffer.from(digest(await req.text())),
        Buffer.from(digest(key)),
      )
    ) {
      attempts.push(now);
      return no(401);
    }
    const token = randomBytes(32).toString("hex");
    db().prepare("DELETE FROM auth WHERE expires<=?").run(now);
    db()
      .prepare("INSERT INTO auth VALUES (?,?)")
      .run(digest(token), now + 28800000);
    jar.set("ayar-session", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: origin.startsWith("https:"),
      path: "/",
      maxAge: 28800,
    });
    return Response.json({ ok: true });
  }
  if (!(await allowed())) return no(403);
  if (action === "logout") {
    db()
      .prepare("DELETE FROM auth WHERE token=?")
      .run(digest(jar.get("ayar-session")!.value));
    jar.delete("ayar-session");
  } else if (action === "clip") {
    if (!req.body || !size) return no();
    const reader = req.body.getReader();
    const initial = (await reader.read()).value;
    if (!initial) return no();
    const kind =
      Buffer.from(initial).subarray(4, 8).toString() === "ftyp"
        ? "mp4"
        : Buffer.from(initial).subarray(0, 4).toString("hex") === "1a45dfa3"
          ? "webm"
          : "";
    if (!kind) return no();
    const id = randomBytes(20).toString("hex") + "." + kind;
    const path = join(root, id);
    async function* chunks() {
      yield initial!;
      let length = initial!.length;
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        length += value.length;
        if (length > size) throw Error();
        yield value;
      }
      if (length !== size) throw Error();
    }
    try {
      await writeFile(path, chunks(), { flag: "wx", mode: 0o600 });
      return Response.json({ url: "/api/clips/" + id });
    } catch {
      await unlink(path).catch(() => {});
      return no();
    }
  } else if (action === "image") {
    try {
      const input = Buffer.from(await req.arrayBuffer());
      const source = sharp(input, { limitInputPixels: 36000000 });
      if (
        !["jpeg", "png", "webp", "avif", "gif", "heif"].includes(
          (await source.metadata()).format || "",
        )
      )
        return no();
      const data = await source
        .rotate()
        .resize({ width: 2000, withoutEnlargement: true })
        .webp({ quality: 89 })
        .toBuffer();
      const id = randomBytes(20).toString("hex");
      db().prepare("INSERT INTO pictures VALUES (?,?)").run(id, data);
      return Response.json({ url: "/api/pictures/" + id });
    } catch {
      return no();
    }
  } else if (action === "post" || action === "settings") {
    const value = await req.json();
    if (action === "post") {
      if (
        !/^[a-z0-9-]{1,80}$/.test(value.id) ||
        !value.title?.trim() ||
        !value.body?.trim() ||
        typeof value.published !== "boolean"
      )
        return no();
      db()
        .prepare("INSERT OR REPLACE INTO entries VALUES (?,?,?)")
        .run(value.id, JSON.stringify(value), Date.now());
    } else {
      if (
        !/^09[0-9]{9}$/.test(value.phone) ||
        !/^\w{3,60}$/.test(value.eitaa) ||
        !Array.isArray(value.short) ||
        !Array.isArray(value.long) ||
        !value.works ||
        !value.heading?.trim()
      )
        return no();
      db()
        .prepare("INSERT OR REPLACE INTO config VALUES ('main',?)")
        .run(JSON.stringify({ ...settings(), ...value }));
    }
  } else return no();
  return Response.json({ ok: true });
}
