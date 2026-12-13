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
];
async function shortVideoIds() {
  const ids = new Set(snapshot.filter((w) => w.short).map((w) => w.id));
  try {
    const response = await fetch(studio + "/api/get_all_portfolio.php?page=1", {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(3500),
    });
    if (response.ok)
      for (const item of (await response.json()).items) {
        if (item.category_slug === "short-video-editing")
          ids.add(String(item.id));
      }
  } catch {
    /* Keep the last published classifications during an outage. */
  }
  return ids;
}
export async function publishedProjects() {
  try {
    const [shorts, response] = await Promise.all([
      shortVideoIds(),
      fetch(studio + "/nemahang", {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(6000),
      }),
    ]);
    if (!response.ok) return snapshot;
    const html = await response.text();
    const projects = [
      ...html.matchAll(
        /<a class="nm-card[^"]*" href="item\.php\?id=(\d+)">([\s\S]*?)<\/a>/g,
      ),
    ].flatMap(([, id, card]) => {
      const title = card
        .match(/<h2 class="nm-card-title">([^<]+)<\/h2>/)?.[1]
        ?.trim();
      const media = card.match(
        /<(video|img)[^>]+src="\/?(uploads\/[\w.-]+)(?:#[^"]*)?"/,
      );
      const poster = existsSync("public/stills/" + id + ".jpg")
        ? "/stills/" + id + ".jpg"
        : undefined;
      return title && media
        ? [
            {
              id,
              title,
              short: shorts.has(id),
              poster,
              media: studio + "/" + media[2],
              video: media[1] === "video",
            },
          ]
        : [];
    });
    return projects.length ? projects : snapshot;
  } catch {
    return snapshot;
  }
}
