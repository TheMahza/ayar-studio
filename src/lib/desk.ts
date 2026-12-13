import { DatabaseSync } from "node:sqlite";
import { homedir } from "node:os";
import { join } from "node:path";
import { mkdirSync, readFileSync } from "node:fs";
import { cookies } from "next/headers";
import { createHash } from "node:crypto";
import { seed } from "./seed";
export const root = process.env.AYAR_DATA_DIR || join(homedir(), ".ayar-stage");
let storage: DatabaseSync;
export function db() {
  if (!storage) {
    mkdirSync(root, { recursive: true, mode: 0o700 });
    storage = new DatabaseSync(join(root, "studio.db"));
    storage.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
 CREATE TABLE IF NOT EXISTS auth(token TEXT PRIMARY KEY,expires INTEGER);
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
  }
  return storage;
}
export function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}
export function password() {
  try {
    return (
      process.env.AYAR_OWNER_KEY ||
      readFileSync(join(root, "owner-key.txt"), "utf8").trim()
    );
  } catch {
    return "";
  }
}
export async function allowed() {
  const key = (await cookies()).get("ayar-session")?.value;
  return Boolean(
    key &&
    db()
      .prepare("SELECT 1 FROM auth WHERE token=? AND expires>?")
      .get(digest(key), Date.now()),
  );
}
export type Entry = {
  id: string;
  title: string;
  body: string;
  cover: string;
  published: boolean;
  category: string;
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
      clip?: string;
      short?: boolean;
    }
  >;
};
export function settings(): Settings {
  const row = db().prepare("SELECT body FROM config WHERE id='main'").get();
  return row
    ? JSON.parse(String(row.body))
    : {
        heading: "تدوین سینمایی",
        subheading: "روایت تصویری",
        lead: "از اولین راش تا آخرین برش، داستانت را با تصویر روایت می‌کنیم.",
        phone: "09942899165",
        eitaa: "mahzaadmin",
        hero: "",
        about:
          "من بین تایم‌لاین تدوین، لایه‌های فتوشاپ، فریم‌های انیمیشن و خط فرمان پایتون زندگی می‌کنم.",
        short: [
          "برش، اصلاح رنگ و خروجی نهایی",
          "از سناریو تا فیلم‌برداری و تدوین",
          "طراحی و توسعهٔ سایت فارسی",
          "ضبط اجرا، رویداد و نماهای مکمل",
          "نشانه، پوستر و طرح‌های چاپی",
          "تیتراژ، تایپوگرافی و گرافیک متحرک",
        ],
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
