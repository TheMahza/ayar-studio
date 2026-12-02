export interface MusicVideo {
  id: string;
  title: string;
  year: string;
  category: string;
  duration: string;
  poster: string;
  tagline: string;
  /** لینک گوگل درایو (view/preview/share) — اگر خالی باشد، پوستر نمایش داده می‌شود */
  driveUrl?: string;
  featured?: boolean;
}

/**
 * برای افزودن هر نماهنگ، لینک گوگل درایو آن را در `driveUrl` بگذار.
 * هر سه فرمت زیر شناسایی می‌شود:
 *   https://drive.google.com/file/d/FILE_ID/view?usp=sharing
 *   https://drive.google.com/open?id=FILE_ID
 *   https://drive.google.com/file/d/FILE_ID/preview
 */
export const videos: MusicVideo[] = [
  {
    id: "namage-asli",
    title: "نماهنگ",
    year: "۱۴۰۴",
    category: "نماهنگ",
    duration: "—",
    poster: "/images/poster-shabgard.png",
    tagline: "پخش مستقیم از گوگل درایو، داخل همین سایت — بدون واسطه.",
    driveUrl: "https://drive.google.com/file/d/18hcVv9EZCFPMVJ_3LnDc6wBxEubtZQEp/view?usp=sharing",
    featured: true,
  },
  {
    id: "ayineh",
    title: "آینه",
    year: "۱۴۰۳",
    category: "نماهنگ",
    duration: "—",
    poster: "/images/poster-ayineh.png",
    tagline: "ترک‌های آینه، بازتابِ یک هویت — قصه‌ای که در هر فریم، خویش را بازمی‌شناسد.",
    driveUrl: "",
    featured: true,
  },
  {
    id: "tulu",
    title: "طلوع",
    year: "۱۴۰۲",
    category: "نماهنگ",
    duration: "—",
    poster: "/images/poster-tulu.png",
    tagline: "سکوتِ کویر در نخستین نورِ صبح — جایی که روز، اولین قابش را می‌گیرد.",
    driveUrl: "",
  },
  {
    id: "mah",
    title: "ماه",
    year: "۱۴۰۲",
    category: "نماهنگ",
    duration: "—",
    poster: "/images/poster-mah.png",
    tagline: "مهتاب روی موج؛ سیاهِ عمیق و نقره‌ی خنک — رنگ‌هایی که فقط شب می‌شناسد.",
    driveUrl: "",
  },
  {
    id: "folad",
    title: "فولاد",
    year: "۱۴۰۱",
    category: "تیزر",
    duration: "—",
    poster: "/images/poster-folad.png",
    tagline: "ساختار، سایه، جرقه — هویتی که با فولادِ نور کوبیده می‌شود.",
    driveUrl: "",
  },
  {
    id: "khaneh",
    title: "خانه",
    year: "۱۴۰۱",
    category: "نماهنگ",
    duration: "—",
    poster: "/images/poster-khaneh.png",
    tagline: "یک اتاق، یک شعاعِ نور، و غباری که معلق مانده در زمان.",
    driveUrl: "",
  },
];

/** استخراج شناسه فایل از هر شکلی از لینک گوگل درایو */
export function extractDriveId(url: string): string | null {
  if (!url) return null;
  const patterns = [/\/file\/d\/([a-zA-Z0-9_-]{10,})/, /[?&]id=([a-zA-Z0-9_-]{10,})/];
  for (const p of patterns) {
    const m = url.match(p);
    if (m) return m[1];
  }
  return null;
}

/** ساخت لینک Embed قابل پخش داخل iframe */
export function driveEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const id = extractDriveId(url);
  if (!id) return null;
  return `https://drive.google.com/file/d/${id}/preview`;
}
