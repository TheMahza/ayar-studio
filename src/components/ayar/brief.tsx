"use client";
import {useState} from "react";
import {briefs} from "@/lib/brief";
import {ArrowUpLeft} from "lucide-react";
export function Brief({initial,music=false}:{initial?:string;music?:boolean}){
 const [slug,choose]=useState(music?"music-video":initial||"video-editing"),[busy,setBusy]=useState(false),[error,setError]=useState(""),[receipt,done]=useState("");
 const b=briefs.find(i=>i.slug===slug)||briefs[0];
 return receipt?<section className="request-box" role="status"><h2>سفارشت ثبت شد</h2><p>برای پیگیری، این کد رو نگه دار‌ <bdi>{receipt}</bdi></p><a href="/portfolio">دیدن نمونه‌کارها ←</a></section>:
 <form className="request-box" id="brief" method="post" action="/api/orders" onSubmit={async e=>{
 e.preventDefault();if(busy)return;const body=new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string,string>);setBusy(true);setError("");
 try{const r=await fetch("/api/orders",{method:"POST",body}); if(r.ok)done((await r.json()).id);else setError(r.status===429?"کمی بعد دوباره امتحان کن.":r.status===400?"شماره موبایل و مشخصات پروژه رو بررسی کن.":"ثبت انجام نشد. دوباره تلاش کن یا در ایتا پیام بده.")}catch{setError("اتصال برقرار نشد. اطلاعاتت توی فرم مونده.")}finally{setBusy(false)}
 }}>
 <h2>مشخصات پروژه</h2>
 <input name="website" tabIndex={-1} autoComplete="off" hidden/>
 {music?<input type="hidden" name="service" value={slug}/>:<label>خدمت<select name="service" value={b.slug} onChange={e=>choose(e.target.value)}>{briefs.map(i=><option key={i.slug} value={i.slug}>{i.title}</option>)}</select></label>}
 <label>نوع کار<select key={b.slug} name="kind">{b.choices.map(c=><option key={c}>{c}</option>)}</select></label>
 <label>نام و نام خانوادگی<input autoComplete="name" name="name" required minLength={2} maxLength={80}/></label>
 <label>شماره موبایل<input name="phone" type="tel" dir="ltr" placeholder="09…" autoComplete="tel" required maxLength={20}/></label>
 <label>موضوع پروژه<input name="topic" required maxLength={160}/></label>
 <label>زمان تحویل مدنظرت (اختیاری)<input name="date" maxLength={80}/></label>
 <label className="full" key={"detail"+slug}>{b.question}<textarea rows={4} name="details" required minLength={3} maxLength={3000}/></label>
 <small className="full">شماره‌ات برای پیگیری همین سفارش ذخیره می‌شه. <a href="/privacy">حریم خصوصی</a></small>
 <button className="commission" disabled={busy}>{busy?"در حال ثبت…":"ثبت سفارش"} <ArrowUpLeft size={18}/></button><span role="alert">{error}</span></form>
}