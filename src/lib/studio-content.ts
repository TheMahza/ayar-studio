import { existsSync } from "node:fs";
export const studio = "https://ayarst.ir";
export const services = [
  {slug:"video-editing", title:"تدوین ویدیو", intro:"از مرتب کردن راش‌ها تا تدوین، اصلاح رنگ و آماده‌سازی نسخهٔ انتشار.", inputs:"راش‌ها، زمان تقریبی خروجی و نمونه‌ای از ریتم یا سبک مدنظرت را بفرست."},
  {slug:"music-video", title:"ساخت نماهنگ", intro:"ایده، سناریو، برنامه‌ریزی فیلم‌برداری و تدوین بر اساس قطعه و مخاطب.", inputs:"قطعه، متن و هر تصویری را که برای روایت در ذهن داری بفرست."},
  {slug:"web-design", title:"طراحی وب‌سایت", intro:"طراحی و توسعهٔ سایت فارسی برای معرفی کسب‌وکار، انتشار محتوا یا دریافت درخواست.", inputs:"هدف سایت، صفحه‌های موردنیاز و امکاناتی را که لازم داری توضیح بده."},
];
export async function publishedProjects() {
  try {
    const response = await fetch(studio + "/nemahang", {next:{revalidate:300},signal:AbortSignal.timeout(6000)});
    if (!response.ok) return [];
    const html = await response.text();
    return [...html.matchAll(/<a class="nm-card[^"]*" href="item\.php\?id=(\d+)">([\s\S]*?)<\/a>/g)].flatMap(([,id,card])=>{
      const title=card.match(/<h2 class="nm-card-title">([^<]+)<\/h2>/)?.[1]?.trim();
      const media=card.match(/<(video|img)[^>]+src="\/?(uploads\/[\w.-]+)(?:#[^"]*)?"/);
      const poster=existsSync("public/stills/"+id+".jpg") ? "/stills/"+id+".jpg" : undefined;
      return title && media ? [{id,title,poster,media:studio+"/"+media[2],video:media[1]==="video"}] : [];
    });
  } catch { return []; }
}

