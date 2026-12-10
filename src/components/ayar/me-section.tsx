import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";
import { MePortrait } from "@/components/ayar/me-portrait";

/**
 * MeSection — «معرفی من» (index.php بخش me-sec)
 * پرتره‌ی مونوگرام + بج نام، نقش‌ها، چیپ‌ها و CTA.
 * عکس واقعی: /uploads/hanan.jpg — تا وقتی نباشد مونوگرام «ح» نشان داده می‌شود.
 */

const CHIPS = [
  { label: "سازنده نماهنگ", main: true },
  { label: "تدوین ویدیو" },
  { label: "طراحی گرافیک" },
  { label: "بنیان‌گذار استودیو عیار" },
  { label: "مالک BozPoint" },
];

export function MeSection() {
  return (
    <section className="home-section me-sec reveal" id="about-me">
      <MePortrait />

      <div className="me-text">
        <div className="hs-label">
          <span className="bdot" /> معرفی من
        </div>
        <h2 className="me-name">
          سلام، من <span className="gold-fill">محمدحنان</span> هستم
        </h2>
        <div className="me-role gold-fill">سازنده نماهنگ · تدوینگر · طراح</div>

        <p>
          نماهنگ‌سازی برای من شغل نیست؛ طرز نگاه کردنه. از ایده و قاب‌بندی تا تدوین و
          صداگذاری، همه‌ی مراحل را خودم انجام می‌دهم تا خروجی، دقیقاً همون چیزی باشد که
          سر ضبط شدن، در ذهنم بوده.
        </p>
        <p>
          محصول هم می‌سازم؛ <strong>BozPoint</strong> با بیش از ۱۵ هزار کاربر یکی از
          اون‌هاست. برای همین هم نگاه هنری دارم، هم نگاه محصول.
        </p>

        <div className="me-chips">
          {CHIPS.map((c) => (
            <span key={c.label} className={c.main ? "me-chip main" : "me-chip"}>
              {c.label}
            </span>
          ))}
        </div>

        <div className="me-cta">
          <Link href="/nemahang" className="ctap">
            <span className="ctashine" />
            دیدن نماهنگ‌ها
            <ArrowLeft className="ctaarrow" aria-hidden />
          </Link>
          <Link href="/about" className="ctas">
            بیشتر درباره‌ی من
          </Link>
        </div>
      </div>
    </section>
  );
}
