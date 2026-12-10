"use client";

/**
 * MePortrait — پرتره‌ی «معرفی من» (Client، چون onError نیاز به رویداد دارد).
 * عکس واقعی: /uploads/hanan.jpg — تا وقتی نباشد مونوگرام «ح» نشان داده می‌شود.
 */
export function MePortrait() {
  return (
    <div className="me-portrait">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/uploads/hanan.jpg"
        alt="محمدحنان زارع"
        className="me-photo"
        onError={(e) => {
          const img = e.currentTarget;
          if (img.dataset.fallback) return;
          img.dataset.fallback = "1";
          img.style.display = "none";
        }}
      />
      <div className="me-mono" aria-hidden>
        ح
      </div>
      <div className="me-badge">
        <span className="bdot" />
        <div>
          محمدحنان زارع
          <small>بنیان‌گذار استودیو عیار</small>
        </div>
      </div>
    </div>
  );
}
