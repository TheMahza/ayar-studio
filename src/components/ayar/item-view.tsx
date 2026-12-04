"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Share2 } from "lucide-react";

/**
 * ItemView — جزئیات نمونه کار (item.php + loadSingleItem + goBack)
 * رسانه + دکمه‌ی بازگشت + عنوان + بج دسته + توضیح + اشتراک‌گذاری.
 */
export function ItemView({
  item,
}: {
  item: {
    id: number;
    title: string;
    category: string;
    categoryName: string;
    mediaType: "image" | "video";
    mediaUrl: string;
    driveUrl?: string;
    description: string;
  };
}) {
  const router = useRouter();

  const goBack = () => {
    // مثل تابع goBack اصلی: رفرر یا پورتفولیو
    if (typeof window !== "undefined") {
      if (window.history.length > 1) router.back();
      else router.push("/portfolio");
    }
  };

  const onShare = async () => {
    const url = window.location.href;
    const title = document.title;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch {
        /* لغو شد */
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("لینک صفحه کپی شد.");
      } catch {
        prompt("لینک صفحه:", url);
      }
    }
  };

  return (
    <main className="container">
      {/* رسانه */}
      <div className="item-media">
        {item.mediaType === "video" && item.driveUrl ? (
          <iframe
            src={item.driveUrl}
            title={item.title}
            allow="autoplay; fullscreen"
            allowFullScreen
            loading="lazy"
          />
        ) : (
           
          <img src={item.mediaUrl} alt={item.title} />
        )}
      </div>

      {/* ردیف بازگشت + عنوان */}
      <div className="item-header-row">
        <button
          type="button"
          className="back-circle"
          onClick={goBack}
          aria-label="بازگشت به صفحه قبلی"
        >
          <ArrowRight aria-hidden />
        </button>
        <h1 className="item-title-main">{item.title}</h1>
      </div>

      {/* دسته‌بندی و توضیحات */}
      <div className="item-info">
        <a href={`/portfolio?cat=${item.category}`} className="category-badge">
          {item.categoryName}
        </a>
        <p>{item.description}</p>
        <button type="button" className="share-btn" onClick={onShare}>
          <Share2 aria-hidden /> اشتراک‌گذاری
        </button>
      </div>
    </main>
  );
}
