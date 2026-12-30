import { mkdir, readdir, rm, stat, writeFile, lstat } from "node:fs/promises";
import { basename, extname, join, resolve, sep } from "node:path";
import { NextRequest } from "next/server";
import { allowed, sameSite } from "@/lib/desk";

const MAX_FILE = 100 * 1024 * 1024;
import { vault as root, validPart, published, accessRule, setRule, grant } from "@/lib/published";
const fail = (status: number, message = "bad request") => Response.json({ ok: false, error: message }, { status });
function safePath(value: string) { const rel = String(value || "").replace(/\\/g, "/").replace(/^\/+/, ""); if(rel && !rel.split("/").every(validPart)) throw new Error("invalid path"); const abs = resolve(root, rel || "."); if (abs !== root && !abs.startsWith(root + sep)) throw new Error("invalid path"); return { rel: rel === "." ? "" : rel, abs }; }
function validName(value: unknown) { const name = String(value || "").trim(); if (!validPart(name) || name === "." || name === ".." || /[\\/\0]/.test(name) || name.length > 180) throw new Error("invalid name"); return name; }
async function listDirectory(path: string) { const { rel, abs } = safePath(path); await mkdir(abs, { recursive: true, mode: 0o755 }); const rows = await readdir(abs, { withFileTypes: true }); const entries = await Promise.all(rows.filter(e=>validPart(e.name)&&(e.isDirectory()||e.isFile())).map(async (entry) => { const childRel = rel ? `${rel}/${entry.name}` : entry.name; const info = await stat(join(abs, entry.name)); const r=entry.isFile()?await accessRule(childRel):null; return { mode:r?.mode,people:r?.grants.map(g=>g.label).filter(Boolean), name: entry.name, path: childRel, kind: entry.isDirectory() ? "directory" : "file", size: entry.isDirectory() ? 0 : info.size, modified: info.mtimeMs, ext: entry.isDirectory() ? "" : extname(entry.name).slice(1).toLowerCase() }; })); entries.sort((a, b) => Number(b.kind === "directory") - Number(a.kind === "directory") || a.name.localeCompare(b.name, "fa")); return { path: rel, entries }; }
export async function GET(req: NextRequest) { if (req.headers.get("x-ayar-owner") !== "1" || !(await allowed())) return fail(403, "forbidden"); try { return Response.json({ ok: true, ...(await listDirectory(req.nextUrl.searchParams.get("path") || "")) }); } catch { return fail(400, "invalid path"); } }
export async function POST(req: NextRequest) { if (!sameSite(req) || req.headers.get("x-ayar-owner") !== "1" || !(await allowed())) return fail(403, "forbidden"); const action = req.nextUrl.searchParams.get("do") || "upload"; try { if (action === "upload") { const form = await req.formData(); const file = form.get("file"); if (!(file instanceof File) || file.size <= 0 || file.size > MAX_FILE) return fail(413, "file too large"); const folder = safePath(String(form.get("path") || "")); await mkdir(folder.abs, { recursive: true, mode: 0o755 }); const name = validName(basename(file.name)); const target = resolve(folder.abs, name); if (target !== folder.abs && !target.startsWith(folder.abs + sep)) return fail(400, "invalid name"); const rel=folder.rel?folder.rel+'/'+name:name;
    await published(folder.rel);
    if(await lstat(target).then(()=>true,e=>{if(e.code==='ENOENT')return false;throw e}))return fail(409);
    await setRule(rel,{mode:'private',grants:[]});
    await writeFile(target, Buffer.from(await file.arrayBuffer()), { flag: "wx", mode: 0o640 }); return Response.json({ ok: true, path: folder.rel ? `${folder.rel}/${name}` : name }); }
    const value = await req.json().catch(() => null) as Record<string, unknown> | null; if (!value) return fail(400);
    if(action==='access'){
      const {rel}=safePath(String(value.path||''));
      if(!rel||!(await stat(await published(rel))).isFile())return fail(400);
      const r=await accessRule(rel);
      const label=String(value.label||'').trim();
      if(value.mode==='public'||value.mode==='private')await setRule(rel,{mode:value.mode,grants:[]});
      else if(value.mode==='password')await setRule(rel,{mode:'password',grants:[await grant('',String(value.secret||''))]});
      else if(value.mode==='people'){
        if(!label||label.length>80)return fail(400);
        const grants=r.mode==='people'?r.grants.filter(g=>g.label!==label):[];
        if(!value.revoke)grants.push(await grant(label,String(value.secret||'')));
        await setRule(rel,{mode:grants.length?'people':'private',grants});
      }else return fail(400);
      return Response.json({ok:true});
    }
    if (action === "mkdir") { const folder = safePath(String(value.path || "")); await mkdir(join(folder.abs, validName(value.name)), { recursive: false, mode: 0o755 }); }
    else if (action === "delete") { const target = safePath(String(value.path || "")); if (!target.rel) return fail(400, "cannot delete root"); await rm(target.abs, { recursive: true, force: false }); }

    else return fail(400, "unknown action");
    return Response.json({ ok: true });
  } catch (error) { const message = error instanceof Error && error.message.includes("EEXIST") ? "already exists" : "operation failed"; return fail(400, message); }
}
