import { settings } from "./desk";
import snapshot from "./published.json";
import { existsSync } from "node:fs";
export const studio = "https://ayarst.ir";
export const services = [
  {
    slug: "video-editing",
    title: "تدوین ویدیو",
    intro: "از مرتب کردن راش‌ها تا تدوین، اصلاح رنگ و آماده‌سازی نسخهٔ انتشار.",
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
    title: "طراحی وب‌سایت",
    intro:
      "طراحی و توسعهٔ سایت فارسی برای معرفی کسب‌وکار، انتشار محتوا یا دریافت درخواست.",
    inputs: "هدف سایت، صفحه‌های موردنیاز و امکاناتی را که لازم داری توضیح بده.",
  },
  {
    slug: "filming",
    title: "فیلم‌برداری",
    intro: "از انتخاب لوکیشن و چیدن فهرست نماها تا ضبط اجرا و رویداد.",
    inputs:
      "زمان، محل اجرا، مدت برنامه و فهرست لحظه‌هایی که باید ثبت شوند را بفرست.",
  },
  {
    slug: "graphic",
    title: "طراحی گرافیک",
    intro: "طراحی نشانه، پوستر، جلد و اقلام چاپی برای یک مجموعه یا رویداد.",
    inputs: "متن نهایی، نشان مجموعه، ابعاد و محل نمایش یا چاپ را مشخص کن.",
  },
  {
    slug: "motion",
    title: "موشن‌گرافیک",
    intro: "جان دادن به نوشته‌ها و عناصر گرافیکی برای تیتراژ و ویدیوهای کوتاه.",
    inputs: "فایل‌های گرافیکی، متن، مدت تقریبی و محل انتشار را بفرست.",
  },
];

type Work = {
  hls?: boolean;
  id: string;
  title: string;
  media: string;
  video: boolean;
  poster?: string;
  short: boolean;
};
async function read(path: string) {
  const r = await fetch(studio + path, {
    next: { revalidate: 300 },
    signal: AbortSignal.timeout(5000),
  });
  if (!r.ok) throw Error("Archive unavailable");
  return r;
}
async function gallery() {
  const items: Work[] = [];
  for (let page = 1; page <= 50; page++) {
    try {
      const data = await (
        await read("/api/get_all_portfolio.php?page=" + page)
      ).json();
      for (const row of data.items) {
        const id = String(row.id),
          title = String(row.title || "").trim();
        const file = String(row.media_url || "")
          .replace(/^https:\/\/ayarst\.ir\//, "")
          .replace(/^\/?(uploads\/)?/, "");
        if (
          !/^\d+$/.test(id) ||
          !title ||
          !/^[^/?#\\]+\.(png|jpe?g|gif|webp|avif|mp4|webm|mov|m4v)$/i.test(file)
        )
          continue;
        const video = /\.(mp4|webm|mov|m4v)$/i.test(file);
        items.push({
          id,
          title,
          video,
          media: studio + "/uploads/" + encodeURIComponent(file),
          short: video && row.category_slug === "short-video-editing",
        });
      }
      if (!data.has_more || !data.items.length) break;
    } catch {
      break;
    }
  }
  return items;
}
export async function sourceWorks(): Promise<Work[]> {
  const [items, html] = await Promise.all([
    gallery(),
    read("/nemahang")
      .then((r) => r.text())
      .catch(() => ""),
  ]);
  const films: Work[] = [];
  for (const [, id, card] of html.matchAll(
    /<a class="nm-card[^"]*" href="item\.php\?id=(\d+)">([\s\S]*?)<\/a>/g,
  )) {
    const title = card
      .match(/<h2 class="nm-card-title">([^<]+)<\/h2>/)?.[1]
      ?.trim();
    const media = card.match(
      /<(video|img)[^>]+src="\/?(uploads\/[\w.-]+)(?:#[^"]*)?"/,
    );
    if (title && media)
      films.push({
        id,
        title,
        short: snapshot.some((w) => w.id === id && w.short),
        media: studio + "/" + media[2],
        video: media[1] === "video",
      });
  }
  const all = new Map(
    [...(films.length ? films : snapshot), ...items].map((w) => [w.id, w]),
  );
  return Array.from(all.values(), (w) => ({
    ...w,
    poster:
      w.video && existsSync("public/stills/" + w.id + ".jpg")
        ? "/stills/" + w.id + ".jpg"
        : undefined,
  }));
}

export async function publishedProjects(): Promise<Work[]> {
  const prefs = settings().works;
  const works = await sourceWorks();
  for (const [id, p] of Object.entries(prefs))
    if (p.image || p.clip)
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
      ...w,
      hls: existsSync("public/cinema/" + w.id + "/index.m3u8"),
      title: prefs[w.id]?.title || w.title,
    }))
    .sort(
      (a, b) =>
        Number(!!prefs[b.id]?.featured) - Number(!!prefs[a.id]?.featured),
    );
}
