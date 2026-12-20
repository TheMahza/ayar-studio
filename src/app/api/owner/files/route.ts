import { mkdir, readdir, rm, stat, writeFile, rename } from "node:fs/promises";
import { basename, extname, join, resolve, sep } from "node:path";
import { NextRequest } from "next/server";
import { allowed, sameSite } from "@/lib/desk";

const MAX_FILE = 100 * 1024 * 1024;
const root = resolve(process.env.UPLOADS_DIR || join(process.cwd(), "public", "uploads"));
const fail = (status: number, message = "bad request") => Response.json({ ok: false, error: message }, { status });
function safePath(value: string) { const rel = String(value || "").replace(/\\/g, "/").replace(/^\/+/, ""); const abs = resolve(root, rel || "."); if (abs !== root && !abs.startsWith(root + sep)) throw new Error("invalid path"); return { rel: rel === "." ? "" : rel, abs }; }
function validName(value: unknown) { const name = String(value || "").trim(); if (!name || name === "." || name === ".." || /[\\/\0]/.test(name) || name.length > 180) throw new Error("invalid name"); return name; }
async function listDirectory(path: string) { const { rel, abs } = safePath(path); await mkdir(abs, { recursive: true, mode: 0o755 }); const rows = await readdir(abs, { withFileTypes: true }); const entries = await Promise.all(rows.map(async (entry) => { const childRel = rel ? `${rel}/${entry.name}` : entry.name; const info = await stat(join(abs, entry.name)); return { name: entry.name, path: childRel, kind: entry.isDirectory() ? "directory" : "file", size: entry.isDirectory() ? 0 : info.size, modified: info.mtimeMs, ext: entry.isDirectory() ? "" : extname(entry.name).slice(1).toLowerCase() }; })); entries.sort((a, b) => Number(b.kind === "directory") - Number(a.kind === "directory") || a.name.localeCompare(b.name, "fa")); return { path: rel, entries }; }
export async function GET(req: NextRequest) { if (req.headers.get("x-ayar-owner") !== "1" || !(await allowed())) return fail(403, "forbidden"); try { return Response.json({ ok: true, ...(await listDirectory(req.nextUrl.searchParams.get("path") || "")) }); } catch { return fail(400, "invalid path"); } }
export async function POST(req: NextRequest) { if (!sameSite(req) || req.headers.get("x-ayar-owner") !== "1" || !(await allowed())) return fail(403, "forbidden"); const action = req.nextUrl.searchParams.get("do") || "upload"; try { if (action === "upload") { const form = await req.formData(); const file = form.get("file"); if (!(file instanceof File) || file.size <= 0 || file.size > MAX_FILE) return fail(413, "file too large"); const folder = safePath(String(form.get("path") || "")); await mkdir(folder.abs, { recursive: true, mode: 0o755 }); const name = validName(basename(file.name)); const target = resolve(folder.abs, name); if (target !== folder.abs && !target.startsWith(folder.abs + sep)) return fail(400, "invalid name"); await writeFile(target, Buffer.from(await file.arrayBuffer()), { flag: "wx", mode: 0o640 }); return Response.json({ ok: true, path: folder.rel ? `${folder.rel}/${name}` : name }); }
    const value = await req.json().catch(() => null) as Record<string, unknown> | null; if (!value) return fail(400);
    if (action === "mkdir") { const folder = safePath(String(value.path || "")); await mkdir(join(folder.abs, validName(value.name)), { recursive: false, mode: 0o755 }); }
    else if (action === "delete") { const target = safePath(String(value.path || "")); if (!target.rel) return fail(400, "cannot delete root"); await rm(target.abs, { recursive: true, force: false }); }
    else if (action === "rename") { const target = safePath(String(value.path || "")); if (!target.rel) return fail(400, "cannot rename root"); await readdir(resolve(target.abs, "..")); await rename(target.abs, join(resolve(target.abs, ".."), validName(value.name))); }
    else return fail(400, "unknown action");
    return Response.json({ ok: true });
  } catch (error) { const message = error instanceof Error && error.message.includes("EEXIST") ? "already exists" : "operation failed"; return fail(400, message); }
}