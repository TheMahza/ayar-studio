/**
 * داده‌های استودیو عیار — دسته‌بندی‌ها و آیتم‌ها
 * (بازسازی وفادار ساختار API سایت اصلی: get_homepage_portfolio)
 */

export interface AyarCategory {
  slug: string;
  name: string;
  /** رنگ‌های گرادیانت کارت دسته (مثل portfolio.php) */
  c1: string;
  c2: string;
}

export interface AyarItem {
  id: number;
  title: string;
  category: string; // slug
  mediaType: "image" | "video";
  mediaUrl: string;
  /** لینک پخش گوگل‌درایو برای آیتم‌های ویدیویی */
  driveUrl?: string;
  description: string;
  featured?: boolean;
  year: string;
}

export const CATEGORIES: AyarCategory[] = [
  { slug: "nemahang", name: "نماهنگ", c1: "#22190b", c2: "#0d0d13" },
  { slug: "ad-design", name: "طراحی تبلیغاتی", c1: "#221d0e", c2: "#0d0d13" },
  { slug: "mazhabi-design", name: "طراحی مذهبی", c1: "#1a1822", c2: "#0d0d13" },
  { slug: "logo-design", name: "طراحی لوگو", c1: "#211910", c2: "#0d0d13" },
  { slug: "short-video", name: "ویدیو کوتاه", c1: "#131b22", c2: "#0d0d13" },
  { slug: "video-editing", name: "تدوین ویدیو", c1: "#18141e", c2: "#0d0d13" },
];

export const ITEMS: AyarItem[] = [
  {
    id: 1,
    title: "نماهنگ شبگرد",
    category: "nemahang",
    mediaType: "video",
    mediaUrl: "/uploads/poster-shabgard.png",
    driveUrl: "https://drive.google.com/file/d/18hcVv9EZCFPMVJ_3LnDc6wBxEubtZQEp/preview",
    description:
      "نماهنگ کامل با تدوین ریتمیک، کالر گریید سینمایی و صداگذاری — پروژه‌ی منتخب استودیو.",
    featured: true,
    year: "۱۴۰۴",
  },
  {
    id: 2,
    title: "طلوع",
    category: "nemahang",
    mediaType: "image",
    mediaUrl: "/uploads/poster-tulu.png",
    description: "تدوین نماهنگ کویر در اولین نور صبح؛ برش‌های آروم و پالت گرم.",
    year: "۱۴۰۲",
  },
  {
    id: 3,
    title: "ماه",
    category: "nemahang",
    mediaType: "image",
    mediaUrl: "/uploads/poster-mah.png",
    description: "نماهنگ شبانه با مهتاب، موج و رنگ‌های سرد؛ تدوین و کالر گریید اختصاصی.",
    year: "۱۴۰۲",
  },
  {
    id: 4,
    title: "آینه",
    category: "nemahang",
    mediaType: "image",
    mediaUrl: "/uploads/poster-ayineh.png",
    description: "نماهنگی درباره‌ی هویت و بازتاب؛ ساختار روایی و موشن آرام.",
    year: "۱۴۰۳",
  },
  {
    id: 5,
    title: "فولاد",
    category: "nemahang",
    mediaType: "image",
    mediaUrl: "/uploads/poster-folad.png",
    description: "تیزر کوتاه با ساختار، سایه و جرقه؛ ریتم تند و برش‌های تیز.",
    year: "۱۴۰۱",
  },
  {
    id: 6,
    title: "خانه",
    category: "nemahang",
    mediaType: "image",
    mediaUrl: "/uploads/poster-khaneh.png",
    description: "تیزر یک دقیقه‌ای؛ یک اتاق و یک شعاع نور — قاب‌بندی مینیمال.",
    year: "۱۴۰۱",
  },
  {
    id: 7,
    title: "پوستر کمپین بهار",
    category: "ad-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-tulu.png",
    description: "طراحی پوستر کمپین فصلی؛ تایپوگرافی فارسی و ترکیب‌بندی مدرن.",
    year: "۱۴۰۳",
  },
  {
    id: 8,
    title: "بنر فروش ویژه",
    category: "ad-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-folad.png",
    description: "بنر تبلیغاتی دیجیتال با سبک منحصربه‌فرد و رعایت هویت برند.",
    year: "۱۴۰۴",
  },
  {
    id: 9,
    title: "پوستر مناسبت مذهبی",
    category: "mazhabi-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-mah.png",
    description: "پوستر مناسبت با خلق‌وخو معنوی؛ تایپوگرافی و نقوش سنتی بازطراحی‌شده.",
    year: "۱۴۰۲",
  },
  {
    id: 10,
    title: "طراحی لوگو کافه",
    category: "logo-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-ayineh.png",
    description: "لوگوی برند کافه؛ نشان ساده و ماندگار با شخصیت بصری روشن.",
    year: "۱۴۰۳",
  },
  {
    id: 11,
    title: "هویت بصری برند پوشاک",
    category: "logo-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-khaneh.png",
    description: "ست کامل هویت: لوگو، رنگ، تایپوگرافی و راهنمای استفاده.",
    year: "۱۴۰۴",
  },
  {
    id: 12,
    title: "ریل اینستاگرام",
    category: "short-video",
    mediaType: "image",
    mediaUrl: "/uploads/poster-shabgard.png",
    description: "ریل جذاب از ثانیه‌ی اول؛ موشن گرافیک و تدوین سریع برای شبکه‌های اجتماعی.",
    year: "۱۴۰۴",
  },
  {
    id: 13,
    title: "پوستر هیئت",
    category: "mazhabi-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-folad.png",
    description: "پوستر هیئت با کیفیت چاپ؛ ترکیب کلاسیک و مدرن برای مناسبت‌ها.",
    year: "۱۴۰۳",
  },
  {
    id: 14,
    title: "کاور و ست بصری",
    category: "ad-design",
    mediaType: "image",
    mediaUrl: "/uploads/poster-tulu.png",
    description: "ست بصری کمپین: کاور، استوری و بنر — یک زبان بصری یکپارچه.",
    year: "۱۴۰۴",
  },
];

/** نام دسته از روی slug */
export const catName = (slug: string) =>
  CATEGORIES.find((c) => c.slug === slug)?.name ?? "";

/** آیتم از روی id */
export const findItem = (id: number) => ITEMS.find((i) => i.id === id);

/** ۶ آیتم آخر برای کروسل صفحه‌ی اصلی (مثل loadHomePortfolio) */
export const recentItems = () =>
  [...ITEMS].sort((a, b) => b.id - a.id).slice(0, 6);

/** تبدیل عدد به رقم فارسی (مثل toFa در script.js) */
export const toFa = (n: number | string) =>
  String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
