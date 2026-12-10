import type { Metadata } from "next";
import Link from "next/link";
import { Target, Eye, Users, Gem, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";
import { MePortrait } from "@/components/ayar/me-portrait";

/** صفحه‌ی درباره — شخصی، به نام محمدحنان زارع (بازسازی about.php پچ شخصی‌سازی) */

export const metadata: Metadata = {
  title: "محمدحنان زارع — درباره",
  description:
    "محمدحنان زارع؛ سازنده نماهنگ، تدوینگر و بنیان‌گذار استودیو عیار. نماهنگ می‌سازد، تدوین می‌کند و طراحی می‌کند.",
  alternates: { canonical: "/about" },
};

const CARDS = [
  {
    icon: Target,
    title: "مأموریت من",
    desc: "ساختن تصویری که در یاد بماند — از ایده‌ی اول تا تدوین نهایی، همه‌ی مراحل با وسواس و دقت.",
  },
  {
    icon: Eye,
    title: "دیدگاه من",
    desc: "هر پروژه یک روایت است؛ قاب، صدا و ریتم باید در خدمت همان روایت باشند، نه تزئین آن.",
  },
  {
    icon: Users,
    title: "همراهی مشتری",
    desc: "از جلسه‌ی اول تا تحویل نهایی کنار مشتری هستم — بازخورد، اصلاح و تکرار تا رضایت کامل.",
  },
];

const TIMELINE = [
  { year: "۱۴۰۰", title: "تأسیس استودیو عیار", desc: "شروع فعالیت با تمرکز بر طراحی تبلیغاتی" },
  { year: "۱۴۰۱", title: "توسعه خدمات ویدیو", desc: "اضافه شدن تدوین ویدیو و تولید محتوای ویدیویی" },
  { year: "۱۴۰۲", title: "بیش از ۱۰۰ پروژه موفق", desc: "رسیدن به ۱۰۰+ پروژه تکمیل‌شده و رضایت مشتریان" },
  { year: "۱۴۰۵", title: "عیار ۲۰۲۶ — ارتقاء کامل", desc: "تیم متخصص‌تر، ابزارهای جدیدتر، ۲۰۰+ پروژه موفق" },
];

export default function AboutPage() {
  return (
    <>
      <div className="page-hero-banner">
        <div className="phb-orb phb-o1" />
        <div className="phb-orb phb-o2" />
        <div className="phb-grid" />
        <div className="container phb-inner">
          <div className="phb-badge">
            <span className="bdot" />
            درباره
          </div>
          <h1 className="phb-title">
            محمدحنان <span className="gold-grad">زارع</span>
          </h1>
          <p className="phb-sub">
            سازنده نماهنگ · تدوینگر · بنیان‌گذار استودیو عیار
          </p>
        </div>
      </div>

      <main className="container about-content">
        {/* معرفی من */}
        <section className="me-sec about-intro reveal">
          <MePortrait />
          <div className="me-text">
            <h2 className="me-name">
              من <span className="gold-fill">محمدحنان</span> هستم
            </h2>
            <div className="me-role gold-fill">کسی که نماهنگ می‌سازد</div>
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
              <span className="me-chip main">سازنده نماهنگ</span>
              <span className="me-chip">تدوین ویدیو</span>
              <span className="me-chip">طراحی گرافیک</span>
              <span className="me-chip">بنیان‌گذار استودیو عیار</span>
              <span className="me-chip">مالک BozPoint</span>
            </div>
            <div className="me-cta">
              <Link href="/nemahang" className="ctap">
                <span className="ctashine" />
                دیدن نماهنگ‌ها
              </Link>
              <Link href="/order" className="ctas">
                سفارش نماهنگ
              </Link>
            </div>
          </div>
        </section>

        <div className="about-grid">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} className="about-card" delay={i * 0.15}>
              <div className="ac-icon">
                <c.icon aria-hidden />
              </div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </Reveal>
          ))}
        </div>

        {/* عیار یعنی چه */}
        <Reveal className="about-card about-card--wide" delay={0.3}>
          <div className="ac-icon">
            <Gem aria-hidden />
          </div>
          <h3>عیار یعنی چه؟</h3>
          <p>
            عیار یعنی سنجیدن خلوص. این استودیو را با همین وسواس ساخته‌ام: هر کاری باید قبل از
            تحویل، «عیار» بخورد.
          </p>
        </Reveal>

        {/* محزا — امضای همه‌ی کارها (بازآفرینیِ hub mahza.art) */}
        <Reveal className="about-card about-card--wide mz-about-brand" delay={0.4}>
          <div className="ac-icon">
            <Sparkles aria-hidden />
          </div>
          <h3>محزا؛ امضای همه‌ی کارها</h3>
          <p>
            دنیای من فقط استودیو نیست. محزا برندِ مشترکِ همه‌ی محصولاتم است — از
            <strong> بزپوینت </strong>با ۱۵ هزار بازیکن و <strong>بوز آکادمی</strong>،
            تا پروژه‌های وبِ سفارشی مثل <strong>فروشگاه یاس نبوی</strong>. همه‌شان یک
            وسواس مشترک دارند: محصولی که بماند.
          </p>
          <div className="me-chips mz-about-chips">
            <span className="me-chip main">محزا · Mahza</span>
            <span className="me-chip">بزپوینت</span>
            <span className="me-chip">بوز آکادمی</span>
            <span className="me-chip">فروشگاه یاس نبوی</span>
          </div>
        </Reveal>

        <div className="about-timeline">
          <h2 className="category-title">
            <span className="cat-title-text">مسیر من</span>
          </h2>
          <div className="timeline">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.year} className="tl-item" delay={i * 0.12}>
                <div className="tl-dot" />
                <div className="tl-body">
                  <span className="tl-year">{t.year}</span>
                  <h4>{t.title}</h4>
                  <p>{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </main>

      <div className="cta-banner-row">
        <div className="container">
          <div className="cta-banner">
            <div className="ctab-orb" />
            <span className="ctab-title">نماهنگ بعدی، مال تو باشد</span>
            <Link href="/order" className="ctap">
              سفارش نماهنگ <span className="ctaarrow">←</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
