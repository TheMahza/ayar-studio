import type { Metadata } from "next";
import { Target, Eye, Users } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";

/** صفحه‌ی درباره ما — بازسازی وفادارِ about.php */
export const metadata: Metadata = {
  title: "درباره ما",
  alternates: { canonical: "/about" },
};

const CARDS = [
  {
    icon: Target,
    title: "مأموریت ما",
    desc: "استودیو عیار با هدف ارائه خدمات خلاقانه بصری در حوزه طراحی گرافیک، تدوین ویدیو و هویت بصری برند تأسیس شده است.",
  },
  {
    icon: Eye,
    title: "دیدگاه ما",
    desc: "ما باور داریم هر برند داستانی منحصربه‌فرد دارد. وظیفه ما روایت آن داستان با زبان تصویر است.",
  },
  {
    icon: Users,
    title: "تیم ما",
    desc: "تیم عیار از طراحان، متخصصان تدوین و استراتژیست‌های محتوا تشکیل شده که همگی با شور و اشتیاق کار می‌کنند.",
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
            درباره ما
          </div>
          <h1 className="phb-title">
            استودیو <span className="gold-grad">عیار</span>
          </h1>
          <p className="phb-sub">تیمی از خلاقان متعهد به ساختن تصاویر ماندگار</p>
        </div>
      </div>

      <main className="container about-content">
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

        <div className="about-timeline">
          <h2 className="category-title">
            <span className="cat-title-text">مسیر ما</span>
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
            <span className="ctab-title">با ما همراه شوید</span>
            <a href="/order" className="ctap">
              ثبت سفارش <span className="ctaarrow">←</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
