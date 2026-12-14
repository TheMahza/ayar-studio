"use client";
import {useState} from "react";
import {Frame} from "./cinema";
import type {publishedProjects} from "@/lib/studio-content";
import {ArrowLeft,ArrowRight} from "lucide-react";
export function CuttingRoom({works}:{works:Awaited<ReturnType<typeof publishedProjects>>}){
 const [active,set]=useState(0),[start,touch]=useState(0);
 if(!works.length)return null;
 const n=works.length,move=(d:number)=>set(a=>(a+d+n)%n);
 return <section className="cutting" aria-label="میز تدوین" onKeyDown={e=>{if(e.key==="ArrowLeft")move(1);if(e.key==="ArrowRight")move(-1)}}>
 <div className="viewer" onTouchStart={e=>touch(e.touches[0].clientX)} onTouchEnd={e=>{const delta=e.changedTouches[0].clientX-start;if(Math.abs(delta)>50)move(Math.sign(delta))}}><Frame key={works[active].id} project={works[active]} strip lit/></div>
 <div className="samples">{works.map((w,i)=><button key={w.id} aria-label={w.title} aria-pressed={i===active} onClick={()=>set(i)}>{w.poster?<img src={w.poster} alt=""/>:i+1}</button>)}</div>
 <div className="shuttle"><button aria-label="قبلی" onClick={()=>move(-1)}><ArrowRight/></button><a aria-live="polite" href={"/portfolio/"+works[active].id}>{works[active].title}</a><button aria-label="بعدی" onClick={()=>move(1)}><ArrowLeft/></button></div></section>
}
export function ServiceOptions({slug}:{slug:string}){
 const choices:Record<string,string[][]>={
 "video-editing":[["کوتاه","برای ریلز، جملهٔ اصلی رو به شروع می‌آریم و جای زیرنویس رو با کادر عمودی تنظیم می‌کنیم."],["بلند","برای گفت‌وگو یا گزارش، برداشت‌های پراکنده رو فصل‌بندی می‌کنیم تا رشتهٔ حرف از دست نره."],["نماهنگ","متن و اجرای قطعه مسیر انتخاب نماها و نقطهٔ برش رو تعیین می‌کنن."]],
 "music-video":[["اجرای گروه","جای دوربین و ترتیب نماهای جمعی و تک‌خوان رو با بندهای قطعه هماهنگ می‌کنیم."],["روایی","با یک تصویر از شعر شروع می‌کنیم و مسیر شخصیت رو در طول قطعه می‌نویسیم."],["ترکیبی","اتصال اجرای گروه و صحنه‌های داستانی رو پیش از ضبط روی قطعه مشخص می‌کنیم."]],
 graphic:[["تبلیغاتی","برای معرفی یک رویداد یا کسب‌وکار، تیتر و دعوت به اقدام رو در اندازهٔ استوری و پوستر امتحان می‌کنیم."],["مذهبی","برای اطلاع‌رسانی مراسم، نام مناسبت و زمان و نشانی رو با توجه به محل نصب یا انتشار می‌چینیم."]],
 "web-design":[["معرفی و نمونه‌کار","مسیر دیدن نمونه، شناخت خدمات و تماس رو برای کسی که با گوشی وارد می‌شه کوتاه می‌کنیم."],["فروشگاه","از جست‌وجو و مقایسه تا ثبت خرید، نیازهای مشتری و مدیریت سفارش رو مشخص می‌کنیم."],["محتوایی","دسته‌بندی، جست‌وجو و ویرایش نوشته‌ها رو براساس روال کار نویسنده‌ها طراحی می‌کنیم."]]};
 const [index,select]=useState(0),items=choices[slug];
 if(!items)return null;
 return <section className="studio-wrap options"><div>{items.map(([t],i)=><button key={t} aria-pressed={index===i} onClick={()=>select(i)}>{t}</button>)}</div><p aria-live="polite">{items[index][1]}</p>{slug==="video-editing"&&<a href="/services/video-editing/music-video">ساخت نماهنگ، از سناریو تا تدوین ←</a>}{slug==="music-video"&&<a href="/nemahang">تماشای نماهنگ‌های عیار ←</a>}</section>
}