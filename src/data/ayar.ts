/**
 * کاتالوگ نمونه‌کارهای واقعی استودیو عیار
 * عناوین، شناسه‌ها، دسته‌بندی‌ها و نشانی رسانه‌ها از صفحات عمومی سایت فعلی استخراج شده‌اند.
 * برای افزودن نمونه‌کار جدید، فقط اطلاعات تأییدشده را به این فهرست اضافه کنید.
 */
export interface AyarCategory {
  slug: string;
  name: string;
  c1: string;
  c2: string;
}
export interface AyarItem {
  id: number;
  title: string;
  category: string;
  mediaType: "image" | "video";
  mediaUrl: string;
  description: string;
  featured?: boolean;
  year: string;
}
export const CATEGORIES: AyarCategory[] = [
  { slug: "video-editing", name: "تدوین ویدیو", c1: "#241a0c", c2: "#0d0d13" },
  { slug: "short-video-editing", name: "تدوین ویدیو کوتاه", c1: "#151d24", c2: "#0d0d13" },
];
const LONG_FORM = "نمونه‌کار واقعی در دستهٔ تدوین ویدیو.";
const SHORT_FORM = "نمونه‌کار واقعی در دستهٔ تدوین ویدیو کوتاه.";
export const ITEMS: AyarItem[] = [
  { id: 123, title: "نماهنگ به خونه برگردیم", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/item_6a6e6072b2367_1785618546.mp4", description: LONG_FORM, featured: true, year: "" },
  { id: 117, title: "نماهنگ مثل حسین", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1783590346_75b79fe2fe.mp4", description: LONG_FORM, year: "" },
  { id: 112, title: "آقای شهید ایران", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1783178221_83d96986ca.mp4", description: LONG_FORM, year: "" },
  { id: 87, title: "نماهنگ شب های جمعه", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1782560056_707ef61c8c.mp4", description: LONG_FORM, year: "" },
  { id: 86, title: "نماهنگ مثل ماهی", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1782559763_50b7d186d2.mp4", description: LONG_FORM, year: "" },
  { id: 63, title: "نماهنگ آوای ظهور", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779881850_ecb9cee7ad.webm", description: LONG_FORM, year: "" },
  { id: 62, title: "نماهنگ قرآن میخونم", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779881566_696b81a6f6.webm", description: LONG_FORM, year: "" },
  { id: 61, title: "نماهنگ شادباش", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779881474_563973270a.webm", description: LONG_FORM, year: "" },
  { id: 60, title: "نماهنگ خادم‌الرضا", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779881024_d2bfed0554.webm", description: LONG_FORM, year: "" },
  { id: 59, title: "نماهنگ رویای‌ظهور", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779880828_70ab8c78fb.webm", description: LONG_FORM, year: "" },
  { id: 58, title: "نماهنگ برکتِ‌خونه", category: "video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779874883_98737ef755.webm", description: LONG_FORM, year: "" },
  { id: 85, title: "چقد سخته واسه مادر", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1781263055_400b434d06.mp4", description: SHORT_FORM, year: "" },
  { id: 81, title: "ایوان نجف", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1780420541_97c99b9a5f.mp4", description: SHORT_FORM, year: "" },
  { id: 80, title: "کولی | م چاوشی", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983348_979eed0640.webm", description: SHORT_FORM, year: "" },
  { id: 79, title: "ریلز سرود عموی باوفا", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983306_31fa066942.webm", description: SHORT_FORM, year: "" },
  { id: 78, title: "یعنی امسال ...", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983273_50442b8730.webm", description: SHORT_FORM, year: "" },
  { id: 77, title: "ریلز پیشواز محرم", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983256_2cc9f4a02f.webm", description: SHORT_FORM, year: "" },
  { id: 76, title: "زیبا صنم", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983226_fd5de06382.webm", description: SHORT_FORM, year: "" },
  { id: 75, title: "ریلز - نگار - آریا", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983197_fae363a3c9.webm", description: SHORT_FORM, year: "" },
  { id: 74, title: "هر شب وسط میدان", category: "short-video-editing", mediaType: "video", mediaUrl: "https://ayarst.ir/uploads/1779983162_e6a3b6c688.webm", description: SHORT_FORM, year: "" },
];
export const catName = (slug: string) =>
  CATEGORIES.find((category) => category.slug === slug)?.name ?? "";
export const findItem = (id: number) => ITEMS.find((item) => item.id === id);
export const recentItems = () =>
  [...ITEMS].sort((a, b) => b.id - a.id).slice(0, 6);
export const toFa = (value: number | string) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
