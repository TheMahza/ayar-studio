"use client";
import {useState} from "react";
import {briefs,statuses,type Order} from "@/lib/brief";
export function Inbox({orders,save}:{orders:Order[];save:(o:Order)=>Promise<void>}){
const [list,update]=useState(orders),[filter,set]=useState(""),[query,search]=useState("");
const view=list.filter(o=>(!filter||o.status===filter)&&[o.id,o.body.phone,o.body.name,o.body.topic].some(t=>t.includes(query)));
return <><div className="tools"><input type="search" placeholder="نام، شماره، موضوع یا کد" onChange={e=>search(e.target.value)}/><select aria-label="فیلتر وضعیت" onChange={e=>set(e.target.value)}><option value="">همه</option>{Object.entries(statuses).map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></div>
{!view.length&&<p>سفارشی در این فهرست نیست.</p>}
{view.map(o=>{const b=o.body;return <details key={o.id} className="panel"><summary>{statuses[o.status]} · {b.name} · {b.topic} · {new Date(o.created).toLocaleDateString("fa-IR",{timeZone:"Asia/Tehran"})}</summary>
<p>{briefs.find(i=>i.slug===b.service)?.title} · {b.kind} · {b.date||"زمان آزاد"}</p><p style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere"}}>{b.details}</p><a href={"tel:"+b.phone}>{b.phone}</a> · <bdi>{o.id}</bdi>
<form onSubmit={async e=>{e.preventDefault();const f=new FormData(e.currentTarget); const item={...o,status:f.get("status") as Order["status"],note:String(f.get("note"))};try{await save(item);update(l=>l.map(r=>r.id===item.id?item:r))}catch{}}}>
<label>وضعیت<select name="status" defaultValue={o.status}>{Object.entries(statuses).map(([k,t])=><option key={k} value={k}>{t}</option>)}</select></label>
<label>یادداشت خصوصی<textarea name="note" maxLength={3000} defaultValue={o.note}/></label><button className="primary">ذخیرهٔ پیگیری</button></form></details>})}</>}
export function Guide(){return <section className="panel"><h2>پیش از انتشار نوشته</h2>
<p>۱. به سؤال خواننده فکر کن. «چطور راش‌های یک اجرا رو برای تدوین آماده کنیم؟» موضوع روشن‌تری از «چند نکته» داره. جواب کوتاه رو همون اول بنویس.</p>
<p>۲. در تحریریه عنوان جست‌وجو رو کوتاه و مخصوص همین صفحه بنویس. در توضیحات، یک یا دو جمله دربارهٔ چیزی که خواننده یاد می‌گیره اضافه کن. پیش‌نمایش رو روی گوشی هم بخون.</p>
<p>۳. برای هر بخش از تیتر سطح دو استفاده کن. بین کروشه‌های تصویر توضیحی از خود عکس بنویس. اگر مثال واقعی داری به صفحهٔ همون پروژه لینک بده.</p>
<p>۴. بعد از انتشار لینک مطلب رو باز کن. صفحه‌های منتشرشده به‌صورت خودکار در <a href="/sitemap.xml">نقشهٔ سایت</a> قرار می‌گیرن. آدرس نقشه رو در بخش Sitemaps سرچ کنسول ثبت کن و با URL Inspection وضعیت صفحه رو ببین.</p></section>}
