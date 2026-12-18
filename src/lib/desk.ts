import { DatabaseSync } from "node:sqlite";
import { homedir } from "node:os";
import { join } from "node:path";
import { mkdirSync, readFileSync } from "node:fs";
import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { seed } from "./seed";
import { editorialDrafts } from "./editorial-drafts";
export const root = process.env.AYAR_DATA_DIR || join(homedir(), ".ayar-local");
let storage: DatabaseSync;
export function db() {
  if (!storage) {
    mkdirSync(root, { recursive: true, mode: 0o700 });
    storage = new DatabaseSync(join(root, "studio.db"));
    storage.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,expires INTEGER,activity INTEGER);
 CREATE TABLE IF NOT EXISTS limits(bucket TEXT PRIMARY KEY,n INTEGER,expires INTEGER);
 CREATE TABLE IF NOT EXISTS orders(id TEXT PRIMARY KEY,created INTEGER,body TEXT,status TEXT DEFAULT 'new',note TEXT DEFAULT '');
 CREATE INDEX IF NOT EXISTS order_time ON orders(created);
 CREATE TABLE IF NOT EXISTS config(id TEXT PRIMARY KEY,body TEXT);
 CREATE TABLE IF NOT EXISTS entries(id TEXT PRIMARY KEY,body TEXT,updated INTEGER);
 CREATE TABLE IF NOT EXISTS pictures(id TEXT PRIMARY KEY,data BLOB);
 CREATE TABLE IF NOT EXISTS visits(id TEXT PRIMARY KEY,sid TEXT,path TEXT,work TEXT,seconds REAL,percent INTEGER,stamp INTEGER);
 CREATE INDEX IF NOT EXISTS visit_date ON visits(stamp);`);
    for (const s of seed)
      storage.prepare("INSERT OR IGNORE INTO entries VALUES (?,?,?)").run(
        s.slug,
        JSON.stringify({
          id: s.slug,
          title: s.title,
          cover: "/stills/" + s.image + ".jpg",
          body: s.sections.map(([t, p]) => "## " + t + "\n\n" + p).join("\n\n"),
          published: true,
          category: "داستان عیار",
        }),
        s.slug === "origin" ? 2 : 1,
      );
    const insertDraft = storage.prepare("INSERT OR IGNORE INTO entries VALUES (?,?,?)");
    for (const draft of editorialDrafts) {
      insertDraft.run(draft.id, JSON.stringify(draft), 0);
    }
  }
  return storage;
}
export function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
export function ownerHash() {
  try {
    const hash = (process.env.AYAR_OWNER_HASH || readFileSync(join(root, "owner.argon2"), "utf8")).trim();
    return hash.startsWith("$argon2id$") ? hash : "";
  } catch { return ""; }
}

export function quota(bucket:string, maximum:number, period:number){
 const now=Date.now();
 db().prepare("DELETE FROM limits WHERE expires<=?").run(now);
 return !!db().prepare("INSERT INTO limits VALUES (?,1,?) ON CONFLICT(bucket) DO UPDATE SET n=n+1 WHERE n<? RETURNING n").get(bucket,now+period,maximum);
}

export function sameSite(req:Request) {
 const origin=req.headers.get("origin");
 const host=req.headers.get("host");
 return !!host && (origin==="https://ayarst.ir" && host==="ayarst.ir" ||
   /^(127\.0\.0\.1|localhost)(:\d+)?$/.test(host) && origin==="http://"+host) &&
   ["same-origin",null].includes(req.headers.get("sec-fetch-site"));
}
export function sessionId(key:string) {return digest(ownerHash()+":"+key)}
export async function allowed(){
 const key=(await cookies()).get("ayar-session")?.value;
 if(!key||!ownerHash())return false;
 const now=Date.now();
 return !!db().prepare("UPDATE sessions SET activity=? WHERE token=? AND expires>? AND activity>? RETURNING token").get(now,sessionId(key),now,now-1800000);
}
export type Entry = {
  id: string;
  title: string;
  body: string;
  cover: string;
  published: boolean;
  category: string; seoTitle?:string; description?:string;
};
export function articles(all = false): Entry[] {
  return db()
    .prepare("SELECT body FROM entries ORDER BY updated DESC")
    .all()
    .map((row) => JSON.parse(String(row.body)) as Entry)
    .filter((s) => all || s.published);
}
export type Settings = {
  heading: string;
  subheading: string;
  lead: string;
  phone: string;
  eitaa: string;
  hero: string;
  about: string;
  short: string[];
  long: string[];
  works: Record<
    string,
    {
      title: string;
      hidden: boolean;
      featured: boolean;
      image?: string;
      clip?: string; category?:string;description?:string;thumbnail?:string;
      short?: boolean;
    }
  >;
};
export function settings(): Settings {
  const row = db().prepare("SELECT body FROM config WHERE id='main'").get();
  if(row){const cfg=JSON.parse(String(row.body)) as Settings; if(cfg.short.length>3){for(const k of ["short","long"] as const)cfg[k]=[0,4,2].map(i=>cfg[k][i]||"")}return cfg}
  return {
        heading: "قصه از تو،",
        subheading: "روایت از عیار",
        lead: "از اولین راش تا آخرین برش، داستانت را با تصویر روایت می‌کنیم.",
        phone: "09942899165",
        eitaa: "mahzaadmin",
        hero: "",
        about:
          "من بین تایم‌لاین تدوین، لایه‌های فتوشاپ، فریم‌های انیمیشن و خط فرمان پایتون زندگی می‌کنم.",
        short:["کوتاه، بلند و نماهنگ","طرح تبلیغاتی و مذهبی","از طراحی تا راه‌اندازی"],
        long: [],
        works: {},
      };
}
export function stats() {
  return db()
    .prepare(
      "SELECT * FROM visits WHERE stamp>? ORDER BY stamp DESC LIMIT 2000",
    )
    .all(Date.now() - 30 * 86400000)
    .map((row) => ({ ...row })) as unknown as {
    id: string;
    sid: string;
    path: string;
    work: string;
    seconds: number;
    percent: number;
    stamp: number;
  }[];
}

export function orders(){return db().prepare("SELECT * FROM orders ORDER BY created DESC").all().map(row=>({...row,body:JSON.parse(String(row.body))})) as import("./brief").Order[]}
