import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpLeft,
  Clapperboard,
  Gamepad2,
  GraduationCap,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";

/**
 * MahzaEcosystem — «دنیای محزا»
 * بازآفرینیِ محتوای hub شخصیِ mahza.art روی سیستم طراحی استودیو عیار:
 * محزا امضای برندِ محمدحنان زارع روی همه‌ی کارهاست — از استودیو عیار و
 * بزپوینت تا بوز آکادمی و پروژه‌های وبِ سفارشی.
 */

type Project = {
  icon: LucideIcon;
  fa: string;
  en: string;
  desc: string;
  tag: string;
  foot: string;
  href?: string;
  external?: boolean;
};

const PROJECTS: Project[] = [
  {
    icon: Clapperboard,
    fa: "استودیو عیار",
    en: "AYAR STUDIO",
    desc: "خانه‌ی نماهنگ‌ها؛ از ایده و قاب‌بندی تا تدوین، صداگذاری و تحویل نهایی — همین‌جا، زیر همین سقف.",
    tag: "نماهنگ و تدوین",
    foot: "دیدن نماهنگ‌ها",
    href: "/nemahang",
  },
  {
    icon: Gamepad2,
    fa: "بزپوینت",
    en: "BOZPOINT",
    desc: "بازیِ چتیِ تلگرام با بیش از ۱۵ هزار بازیکن؛ اقتصادِ واقعی، بازار و رقابتِ زنده.",
    tag: "محصول زنده",
    foot: "ورود به بزپوینت",
    href: "https://bozpoint.ir",
    external: true,
  },
  {
    icon: GraduationCap,
    fa: "بوز آکادمی",
    en: "BOOZ ACADEMY",
    desc: "مدرسه‌ی بازی‌گونه‌ی ساختِ بات و بازیِ چتی؛ از صفرِ مطلق تا اقتصاد و بازار — مثل دولینگو، ولی برای کدنویسیِ بازی.",
    tag: "آموزش تعاملی",
    foot: "شروع یادگیری",
    href: "https://a.mahza.art",
    external: true,
  },
  {
    icon: Store,
    fa: "فروشگاه یاس نبوی",
    en: "YAS NABAVI",
    desc: "بازارگاه آنلاینِ مجموعه‌ی فرهنگی یاس نبوی؛ طراحی و توسعه‌ی کاملِ فروشگاه از صفر تا راه‌اندازی.",
    tag: "پروژه‌ی مشتری",
    foot: "طراحی و توسعه از محزا",
  },
];

const MORE = ["بزستان", "میدون", "LilBot", "سامانه‌های اختصاصی"];

const STATS = [
  { num: "۱۵٬۰۰۰+", label: "بازیکنِ بزپوینت" },
  { num: "۱۰۰+", label: "پروژه‌ی تحویل‌شده" },
  { num: "۴", label: "محصول و پلتفرمِ زنده" },
  { num: "۱۴۰۰", label: "سالِ شروعِ همه‌چیز" },
];

export function MahzaEcosystem() {
  return (
    <section className="mz-sec" id="mahza" aria-labelledby="mahza-title">
      <div className="mz-grid-bg" aria-hidden="true" />
      <div className="mz-ghost" aria-hidden="true">محزا</div>

      <div className="container mz-inner">
        <Reveal className="mz-head">
          <div className="hs-label">
            <span className="bdot" /> دنیای محزا
          </div>
          <h2 className="mz-title" id="mahza-title">
            همه‌ی کارها، زیر <span className="mz-gold">یک امضا</span>
          </h2>
          <p className="mz-intro">
            محزا فقط یک اسم نیست؛ امضای وسطِ همه‌ی کارهاست. از استودیو عیار تا بزپوینت
            و بوز آکادمی، هر چیزی که ساخته‌ام زیر همین امضا جمع می‌شود — یک دنیای کوچک
            از تصویر، بازی و وب که همه‌اش از یک وسواس شروع شده: ساختنِ چیزی که در یاد بماند.
          </p>
        </Reveal>

        <div className="mz-grid">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.en} className="mz-card" delay={i * 0.12}>
              <div className="mz-top">
                <div className="mz-ic">
                  <p.icon aria-hidden="true" />
                </div>
                <span className="mz-tag">{p.tag}</span>
              </div>
              <div className="mz-fa">{p.fa}</div>
              <div className="mz-en">{p.en}</div>
              <p className="mz-desc">{p.desc}</p>
              <div className="mz-foot">
                <span className="mz-kicker">{p.foot}</span>
                {p.href ?
                  p.external ? (
                    <a
                      className="mz-go"
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`باز کردن ${p.fa}`}
                    >
                      <ArrowUpLeft aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      className="mz-go"
                      href={p.href}
                      aria-label={`رفتن به ${p.fa}`}
                    >
                      <ArrowLeft aria-hidden="true" />
                    </Link>
                  )
                : null}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mz-more" delay={0.1}>
          <span className="mz-more-label">در همین دنیا:</span>
          {MORE.map((m) => (
            <span className="mz-more-chip" key={m}>
              {m}
            </span>
          ))}
        </Reveal>

        <Reveal className="mz-stats" delay={0.15}>
          {STATS.map((s) => (
            <div className="mz-stat" key={s.label}>
              <b>{s.num}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>

        <Reveal className="mz-sig" delay={0.15}>
          <div className="mz-mark">محزا</div>
          <p className="mz-sig-sub">
            امضای همه‌ی کارهای محمدحنان زارع — از mahza.art تا استودیو عیار
          </p>
          <div className="mz-sig-en">Mahza — The Signature Of Everything I Build</div>
        </Reveal>

        <Reveal className="mz-cta" delay={0.1}>
          <Link href="/order" className="ctap">
            <span className="ctashine" />
            سفارش نماهنگ
          </Link>
          <Link href="/about" className="ctas">
            بیشتر درباره‌ی من
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
