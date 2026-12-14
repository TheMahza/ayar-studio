import { settings } from "./desk";
import snapshot from "./published.json";
import { existsSync } from "node:fs";
export const studio = "https://ayarst.ir";
export const editionsList = [
  {
    slug: "video-editing",
    title: "تدوین ویدیو",
    intro: "ویدیوی کوتاه، فیلم بلند و نماهنگ، از چیدن راش‌ها تا اصلاح رنگ، موشن‌گرافیک و آماده‌سازی نسخه‌های انتشار.",
    inputs:
      "راش‌ها، زمان تقریبی خروجی و نمونه‌ای از ریتم یا سبک مدنظرت را بفرست.",
  },
  {
    slug: "music-video",
    title: "ساخت نماهنگ",
    intro:
      "ایده، سناریو، برنامه‌ریزی فیلم‌برداری و تدوین بر اساس قطعه و مخاطب.",
    inputs: "قطعه، متن و هر تصویری را که برای روایت در ذهن داری بفرست.",
  },
  {
    slug: "web-design",
    title: "طراحی و توسعهٔ وب‌سایت",
    intro:
      "طراحی و توسعهٔ سایت فارسی برای معرفی کسب‌وکار، انتشار محتوا یا دریافت درخواست.",
    inputs: "هدف سایت، صفحه‌های موردنیاز و امکاناتی را که لازم داری توضیح بده.",
  },
  {
    slug: "filming",
    title: "تصویربرداری (تهران و کرج)",
    intro: "عکاسی و فیلم‌برداری از اجرا، رویداد و پشت صحنه در تهران و کرج.",
    inputs:
      "زمان، محل اجرا، مدت برنامه و فهرست لحظه‌هایی که باید ثبت شوند را بفرست.",
  },
  {
    slug: "graphic",
    title: "طراحی گرافیک",
    intro: "طراحی پوستر تبلیغاتی، طرح مذهبی، جلد و اقلام چاپی برای مجموعه‌ها و رویدادها.",
    inputs: "متن نهایی، نشان مجموعه، ابعاد و محل نمایش یا چاپ را مشخص کن.",
  },
];

export const services=[editionsList[0],editionsList[4],editionsList[2]];
type Work = {category?:string;description?:string;
  hls?: boolean;
  preview?: string;
  id: string;
  title: string;
  media: string;
  video: boolean;
  poster?: string;
  short: boolean;
};
export async function sourceWorks(): Promise<Work[]> {
  return snapshot.map((w) => ({ ...w }));
}
export async function publishedProjects(): Promise<Work[]> {
  const prefs = settings().works;
  const works = await sourceWorks();
  for (const [id, p] of Object.entries(prefs))
    if ((p.image || p.clip)&&!works.some(w=>w.id===id))
      works.push({
        id,
        title: p.title,
        media: p.clip || p.image!,
        poster: p.clip ? p.image : undefined,
        video: !!p.clip,
        short: !!p.short,
      });
  return works
    .filter((w) => !prefs[w.id]?.hidden)
    .map((w) => ({
      ...w,poster:prefs[w.id]?.thumbnail|| (w.video?prefs[w.id]?.image:undefined)||w.poster,description:prefs[w.id]?.description||"",category:prefs[w.id]?.category||(!w.video?"تصویر":w.short?"ویدیوی کوتاه":w.title.includes("نماهنگ")?"نماهنگ":"تدوین ویدیو"),
      preview: existsSync("public/glimpses/" + w.id + ".mp4")
        ? "/glimpses/" + w.id + ".mp4"
        : undefined,
      hls: existsSync("public/cinema/" + w.id + "/index.m3u8"),
      title: prefs[w.id]?.title || w.title,
    }))
    .sort(
      (a, b) =>
        Number(!!prefs[b.id]?.featured) - Number(!!prefs[a.id]?.featured),
    );
}
