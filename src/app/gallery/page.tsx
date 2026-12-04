import { redirect } from "next/navigation";

/** گالری به بخش نمونه‌کارها منتقل شد — ریدایرکت دائمی */
export default function GalleryPage() {
  redirect("/portfolio");
}
