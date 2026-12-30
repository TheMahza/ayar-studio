"use client";
import { useEffect, useRef, useState } from "react";
import { Download, File, FileArchive, FileImage, FileText, Folder, FolderPlus, Grid2X2, List, Palette, Search, Trash2, UploadCloud } from "lucide-react";
type Entry = { mode: keyof typeof modes; people:string[]; name: string; path: string; kind: "directory" | "file"; size: number; modified: number; ext: string };
const prettySize = (n: number) => n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`;
const fileIcon = (entry: Entry) => entry.kind === "directory" ? <Folder /> : ["png", "jpg", "jpeg", "webp", "svg", "gif"].includes(entry.ext) ? <FileImage /> : ["zip", "rar", "7z"].includes(entry.ext) ? <FileArchive /> : ["txt", "md", "pdf", "doc", "docx"].includes(entry.ext) ? <FileText /> : <File />;
const publicUrl = (path: string) => "/host/download?file=" + encodeURIComponent(path);
async function call(action: string, value: Record<string, unknown>) { const response = await fetch(`/api/owner/files?do=${action}`, { method: "POST", headers: { "X-AYAR-Owner": "1", "Content-Type": "application/json" }, body: JSON.stringify(value) }); if (!response.ok) throw new Error("عملیات انجام نشد"); return response.json(); }
const modes={private:'خصوصی',public:'عمومی',password:'رمزدار',people:'گیرندگان منتخب'};
function Access({entry,refresh}:{entry:Entry;refresh:()=>Promise<void>}){
 const [open,setOpen]=useState(false),[secret,setSecret]=useState(''),[name,setName]=useState(''),[note,setNote]=useState(''),[pending,setPending]=useState(false);
 const link='/host?file='+encodeURIComponent(entry.path);
 async function update(mode:keyof typeof modes,label='',revoke=false){
   if(pending)return;
   if(mode==='password'&&(secret.length<10||secret.length>200)){setNote('رمز باید ۱۰ تا ۲۰۰ نویسه باشد.');return}
   if(mode==='people'&&!label.trim()){setNote('نام گیرنده را بنویسید.');return}
   const code=mode==='people'&&!revoke?crypto.randomUUID():'';
   setPending(true);setNote('');try{
     await call('access',{path:entry.path,mode,label:label.trim(),secret:code||secret,revoke});
     setSecret('');setName('');setNote(code?'کد یک‌بار نمایش داده می‌شود. برای '+label+' بفرستید: '+code:'دسترسی ذخیره شد');await refresh();
   }catch{setNote('وضعیت را دوباره بررسی کنید.')}finally{setPending(false)}
 }
 return <div className="ac-box" onClick={e=>e.stopPropagation()}>
 <button type="button" aria-expanded={open} onClick={()=>{setOpen(!open);setNote('');setSecret('')}}>دسترسی · {modes[entry.mode]||'خصوصی'}</button>
 {open&&<div className="ac-panel">
 <small>تغییر نوع دسترسی جایگزین مجوز قبلی می‌شود. لینک عمومی را فقط برای فایل‌های بدون محدودیت فعال کنید.</small>
 <div><button disabled={pending} onClick={()=>update('private')}>خصوصی</button> <button disabled={pending} onClick={()=>update('public')}>انتشار عمومی</button></div>
 <input aria-label="رمز فایل" type="password" autoComplete="new-password" placeholder="رمز جدید، حداقل ۱۰ نویسه" maxLength={200} value={secret} onChange={e=>setSecret(e.target.value)}/><button disabled={pending} onClick={()=>update('password')}>ذخیره رمز</button>
 <input aria-label="نام گیرنده" placeholder="نام گیرنده" maxLength={80} value={name} onChange={e=>setName(e.target.value)}/><button disabled={pending} onClick={()=>update('people',name)}>صدور کد اختصاصی</button>
 <small>نام و کد را همراه لینک بفرستید. کد قابل انتقال است. صدور دوباره برای همان نام، کد قبلی را لغو می‌کند.</small>
 {entry.people?.map(n=><div key={n}>{n} <button disabled={pending} onClick={()=>update('people',n,true)}>لغو دسترسی {n}</button></div>)}
 <output style={{userSelect:'text',overflowWrap:'anywhere'}}>{note}</output>
 {entry.mode!=='private'&&<a href={link} target="_blank" rel="noreferrer">باز کردن صفحهٔ فایل ↗</a>}
 </div>}
 </div>
}
export function FileManager() {
  const [compose,setCompose]=useState(false),[draft,setDraft]=useState(''),[title,setTitle]=useState('');
  const [list,setList]=useState(false); const [path, setPath] = useState(""); const [entries, setEntries] = useState<Entry[]>([]); const [style, setStyle] = useState<"aurora" | "obsidian" | "paper">("aurora"); const [query, setQuery] = useState(""); const [busy, setBusy] = useState(false); const input = useRef<HTMLInputElement>(null);
  const refresh = async (next = path) => { const response = await fetch(`/api/owner/files?path=${encodeURIComponent(next)}`, { headers: { "X-AYAR-Owner": "1" } }); if (!response.ok) throw new Error("دسترسی به فایل‌ها ممکن نیست"); const data = await response.json(); setEntries(data.entries || []); };
  useEffect(() => { refresh().catch(() => setEntries([])); }, [path]);
  const upload = async (files: FileList | File[]) => { setBusy(true); try { for (const file of Array.from(files)) { const form = new FormData(); form.append("file", file); form.append("path", path); const response = await fetch("/api/owner/files?do=upload", { method: "POST", headers: { "X-AYAR-Owner": "1" }, body: form }); if (!response.ok) throw new Error("آپلود فایل ناموفق بود"); } await refresh(); return true; } catch { window.alert("آپلود کامل نشد. نام تکراری، حجم فایل و فضای هاست را بررسی کنید."); await refresh(); return false; } finally { setBusy(false); if (input.current) input.current.value = ""; } };
  const mkdir = async () => { const name = window.prompt("نام پوشه را وارد کنید"); if (!name) return; await call("mkdir", { path, name }); await refresh(); };
  const remove = async (entry: Entry) => { if (!window.confirm(`حذف «${entry.name}»؟`)) return; await call("delete", { path: entry.path }); await refresh(); };
  const crumbs = path ? ["", ...path.split("/")] : [""]; const visible = entries.filter(e => !query || e.name.toLowerCase().includes(query.toLowerCase()));
  return <section className={`file-vault file-vault-${style}`}>
    <style>{'.file-vault .vault-card:has(.ac-panel){grid-column:1/-1;height:auto;max-height:none;overflow:visible;display:block;padding:24px}.ac-box{width:100%;margin-block:10px}.ac-panel{display:grid;gap:12px;max-width:470px;margin:12px auto;text-align:start;padding:18px;border:1px solid #879fc455;border-radius:22px;background:#819ac313;backdrop-filter:blur(24px)}.ac-panel input,.ac-box button{font:inherit;font-size:13px;border-radius:13px;padding:9px 14px;border:1px solid #7998c956;color:inherit;background:#839fd223;max-width:100%}.ac-box button{cursor:pointer;transition:transform .25s}.ac-box button:hover{transform:translateY(-2px);background:#6599ed44}.ac-panel small{line-height:2}.ac-panel output{white-space:normal;direction:rtl}'}</style><div className="vault-hero"><div><span className="vault-kicker">AYAR FILE VAULT</span><h2>مدیریت فایل‌ها</h2><p>فایل جدید خصوصی است. از بخش دسترسی آن را منتشر کنید، رمز بگذارید یا کد اختصاصی بسازید.</p></div><div className="vault-style"><Palette size={16} /><span>سبک</span>{(["aurora", "obsidian", "paper"] as const).map(s => <button key={s} aria-pressed={style === s} onClick={() => setStyle(s)}>{s === "aurora" ? "Aurora" : s === "obsidian" ? "Obsidian" : "Paper"}</button>)}</div></div>
    <div className="vault-toolbar"><div className="vault-crumbs">{crumbs.map((crumb, i) => <span key={i}><button onClick={() => setPath(crumbs.slice(1, i + 1).join("/"))}>{crumb || "خانه"}</button>{i < crumbs.length - 1 && <b>/</b>}</span>)}</div><div className="vault-actions"><label className="vault-search"><Search size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="جست‌وجوی فایل" /></label><button aria-expanded={compose} disabled={busy} onClick={()=>setCompose(!compose)}><FileText size={17}/>فایل متنی</button><button onClick={mkdir}><FolderPlus size={17} /> پوشه جدید</button><button className="primary" disabled={busy} onClick={() => input.current?.click()}><UploadCloud size={17} /> {busy ? "در حال آپلود..." : "آپلود فایل"}</button><input ref={input} hidden style={{display:"none"}} type="file" multiple onChange={e => e.target.files && upload(e.target.files)} /></div></div>
    {compose&&<div className="ac-box"><div className="ac-panel"><input value={title} aria-label="نام فایل متنی" placeholder="نام فایل متنی" maxLength={170} onChange={e=>setTitle(e.target.value)}/><textarea rows={5} aria-label="متن فایل" placeholder="متن فایل" value={draft} onChange={e=>setDraft(e.target.value)} style={{width:'100%',padding:14,borderRadius:14,background:'#839fd219',color:'inherit',font:'inherit'}}/><button disabled={busy||!title.trim()||!draft} onClick={async()=>{if(await upload([new window.File([draft],title.trim().replace(/[.]txt$/i,'')+'.txt',{type:'text/plain'})])){setCompose(false);setDraft('');setTitle('')}}}>آپلود متن به‌صورت خصوصی</button></div></div>}
    <div className="vault-drop" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); if (e.dataTransfer.files.length) upload(e.dataTransfer.files); }}><UploadCloud size={25} /><div><strong>فایل‌ها را اینجا رها کن</strong><small>یا از دکمه آپلود استفاده کن · حداکثر ۱۰۰ مگابایت برای هر فایل</small></div></div>
    <div className="vault-list-head"><strong>{visible.length.toLocaleString("fa-IR")} مورد</strong><span><button onClick={()=>setList(false)} aria-pressed={!list} aria-label="نمای شبکه‌ای"><Grid2X2 size={16} /></button><button onClick={()=>setList(true)} aria-pressed={list} aria-label="نمای فهرست"><List size={16} /></button></span></div>
    <div className="vault-grid" style={list?{gridTemplateColumns:"1fr"}:undefined}>{visible.map(entry => <article className={`vault-card ${entry.kind}`} key={entry.path} onClick={() => entry.kind === "directory" && setPath(entry.path)}><div className="vault-icon">{fileIcon(entry)}</div><div className="vault-name" title={entry.name}>{entry.name}</div><small>{entry.kind === "directory" ? "پوشه" : prettySize(entry.size)}</small>{entry.kind==='file'&&<Access entry={entry} refresh={()=>refresh()}/>}<div className="vault-card-actions">{entry.kind === "file" && <a aria-label="دانلود مالک" href={publicUrl(entry.path)+"&owner=1"} target="_blank" rel="noreferrer" download><Download size={15} /></a>}<button onClick={e => {e.stopPropagation();remove(entry)}} aria-label="حذف"><Trash2 size={15} /></button>{entry.kind==="file" && entry.mode!=="private" && <button aria-label="کپی لینک" onClick={async()=>{await navigator.clipboard.writeText(location.origin+"/host?file="+encodeURIComponent(entry.path));window.alert("لینک دانلود کپی شد")}}>کپی لینک</button>}</div></article>)}</div>
    {!visible.length && <div className="vault-empty"><File size={28} /><p>این پوشه هنوز خالی است.</p></div>}<p className="vault-note">فایل‌های عمومی و رمزدار در <a href="/host">مرکز دانلود</a> دیده می‌شوند. فایل گیرندگان منتخب فقط با لینک قابل دسترسی است.</p>
  </section>;
}
