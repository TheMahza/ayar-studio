import { articles, settings } from "@/lib/desk";
import {
  ArrowLeft,
  Film,
  Clapperboard,
  Globe,
  Camera,
  PenTool,
  Blend,
} from "lucide-react";
import { services } from "@/lib/studio-content";
export function ServicesList() {
  const cfg = settings();
  return (
    <div className="offer">
      {services.map(({ title, intro, slug }, i) => {
        const Icon = [Film, Clapperboard, Globe, Camera, PenTool, Blend][i];
        return (
          <a key={slug} href={"/services/" + slug}>
            <Icon />
            <div>
              <h3>{title}</h3>
              <p>
                <span className="mobile-copy">{cfg.short[i]}</span>
                <span className="wide-copy">{cfg.long[i] || intro}</span>
              </p>
            </div>
            <ArrowLeft />
          </a>
        );
      })}
    </div>
  );
}
export function Invitation() {
  return (
    <section className="invitation">
      <div className="studio-wrap">
        <h2>از کجا شروع کنیم؟</h2>
        <p>
          اگر هنوز فقط یک ایده داری، از همان بگو. باهم می‌بینیم برای ساختنش به
          چه چیزهایی نیاز داریم.
        </p>
        <a className="gold-link" href="/order">
          گفت‌وگو با من <ArrowLeft size={18} />
        </a>
      </div>
    </section>
  );
}
export function Page({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main id="main">
      <div className="studio-wrap studio-page">
        <a className="rubric" href="/">
          استودیو عیار
        </a>
        <h1>{title}</h1>
        {children}
      </div>
      <Invitation />
    </main>
  );
}
export function JournalLinks({ all = false }: { all?: boolean }) {
  const posts = articles();
  return (
    <div className="press">
      {posts.slice(0, all ? undefined : 2).map((p) => (
        <a href={"/journal/" + p.id} key={p.id}>
          <img loading="lazy" src={p.cover || "/stills/117.jpg"} alt="" />
          <div>
            <small>
              {p.category} ·{" "}
              {Math.ceil(p.body.split(/\s+/).length / 180).toLocaleString(
                "fa-IR",
              )}{" "}
              دقیقه مطالعه
            </small>
            <h3>{p.title}</h3>
            <span>
              خواندن یادداشت <ArrowLeft size={17} />
            </span>
          </div>
        </a>
      ))}
    </div>
  );
}
export function Questions() {
  return (
    <section id="questions" className="questions">
      <h2>قبل از شروع</h2>
      {[
        [
          "چطور سفارش بدم؟",
          "می‌تونی تماس بگیری یا در ایتا پیام بدی. بگو چی می‌خوای بسازی، کجا منتشرش می‌کنی و چه زمانی به دستت برسه.",
        ],
        [
          "هنوز فیلم نگرفتیم، می‌تونیم شروع کنیم؟",
          "بله. برای نماهنگ، قطعه یا متنش رو بفرست تا دربارهٔ ایده، سناریو و برنامهٔ فیلم‌برداری صحبت کنیم.",
        ],
        [
          "زمان و هزینه چطور مشخص می‌شه؟",
          "مثلاً برای تدوین، حجم راش‌ها و تعداد نسخه‌های خروجی مهمه. این جزئیات رو مرور می‌کنیم و قبل از شروع دربارهٔ زمان و هزینه به توافق می‌رسیم.",
        ],
        [
          "برای اصلاح کار چی بفرستم؟",
          "برای ویدیو دقیقه و ثانیهٔ هر تغییر رو بنویس. برای سایت، یک عکس از صفحه با توضیح کوتاهی کنار اون کمک می‌کنه دقیقاً بدونیم کجای کار رو تغییر بدیم.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
