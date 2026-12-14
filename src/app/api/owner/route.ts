import {verify} from "@node-rs/argon2";
import { writeFile, unlink } from "node:fs/promises";
import { join } from "node:path";
import { root } from "@/lib/desk";
import { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { db, allowed, ownerHash, sessionId, sameSite, quota, settings } from "@/lib/desk";

const no = (status = 400) => Response.json({ ok: false }, { status });
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if(!sameSite(req)||req.headers.get("x-ayar-owner")!=="1")return no(403);

  const action = req.nextUrl.searchParams.get("do");
  const size = Number(req.headers.get("content-length"));
  if(action!=="logout" && (!Number.isSafeInteger(size)||size<=0)) return no(411);
  if (size > (action === "clip" ? 536870912 : 12000000)) return no(413);
  const jar = await cookies();
  if (action === "login") {
    const now = Date.now();
    if(size>256)return no(400);
    if(!quota("owner",8,60000))return no(429);
    const hash=ownerHash();
    if(!hash || !await verify(hash,await req.text()).catch(()=>false))return no(401);
    const token = randomBytes(32).toString("hex");
    db().prepare("DELETE FROM sessions WHERE expires<=? OR activity<=?").run(now,now-1800000);
    db()
      .prepare("INSERT INTO sessions VALUES (?,?,?)")
      .run(sessionId(token), now + 28800000,now);
    jar.set("ayar-session", token, {
      httpOnly: true,
      sameSite: "strict",
      secure: origin!.startsWith("https:"),
      path: "/",
      maxAge: 28800,
    });
    return Response.json({ ok: true });
  }
  if (!(await allowed())) return no(403);
  if (action === "logout") {
    db()
      .prepare("DELETE FROM sessions WHERE token=?")
      .run(sessionId(jar.get("ayar-session")!.value));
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
  } else if(action==="order"){
    const value=await req.json().catch(()=>null);
    if(!value||typeof value.id!=="string"||!["new","contact","accepted","done","closed"].includes(value.status)||typeof value.note!=="string"||value.note.length>3000)return no();
    if(!db().prepare("UPDATE orders SET status=?,note=? WHERE id=?").run(value.status,value.note,value.id).changes)return no(404);
  } else if (action === "post" || action === "settings") {
    const value = await req.json().catch(()=>null); if(!value||typeof value!=="object")return no();
    if (action === "post") {
      if (
        !/^[a-z0-9-]{1,80}$/.test(value.id) ||
        typeof value.title!=="string"||typeof value.body!=="string"||typeof value.category!=="string"||typeof value.cover!=="string"||[value.description,value.seoTitle].some(t=>t!==undefined && (typeof t!=="string"||t.length>400))||!value.title.trim() ||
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
        !value.works || typeof value.works!=="object"||Array.isArray(value.works)||
        Object.entries(value.works).some(([id,p]:[string,any])=>!/^\d{1,20}$/.test(id)||!p||typeof p.title!=="string"||!p.title.trim()||typeof p.hidden!=="boolean"||typeof p.featured!=="boolean"||[p.category,p.description].some(t=>t!=null&&typeof t!=="string")||[p.image,p.thumbnail].some(t=>t && !/^\/api\/pictures\/[a-f0-9]{40}$/.test(t))||p.clip&&!/^\/api\/clips\/[a-f0-9]{40}\.(mp4|webm)$/.test(p.clip))||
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
