import type { Metadata } from "next";
import { Suspense } from "react";
import { GalleryGrid } from "@/components/ayar/gallery-grid";

/** صفحه‌ی گالری — بازسازی وفادارِ gallery.php */
export const metadata: Metadata = {
  title: "گالری",
  description: "مجموعه کامل نمونه‌کارهای استودیو عیار",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="gallery-page">
      <Suspense fallback={<div className="gal-count">در حال بارگذاری…</div>}>
        <GalleryGrid />
      </Suspense>
    </div>
  );
}
