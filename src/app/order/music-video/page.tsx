import { Brief } from "@/components/ayar/brief";
import { settings } from "@/lib/desk";
import { Questions } from "@/components/ayar/studio-pages";
export const metadata = {
  title: "سفارش ساخت نماهنگ",
  alternates: { canonical: "/order/music-video" },
};
export default function MusicOrder() {
  const cfg = settings();
  return (
    <main id="main" className="studio-wrap studio-page">
      <div className="feature music-video">
        <div>
          <a href="/nemahang" className="rubric">
            بازگشت به نماهنگ‌ها
          </a>
          <h1>برای قطعه‌ات چه تصویری در ذهن داری؟</h1>
          <p>
            قطعه رو حتی اگر هنوز نسخهٔ نهایی نیست بفرست. می‌تونیم از اجرای گروه
            شروع کنیم یا برای شعر یک قصه بنویسیم.
          </p>
          <div className="order-actions">
            <a href={"https://eitaa.com/" + cfg.eitaa}>ارسال قطعه در ایتا</a>
            <a href={"tel:" + cfg.phone}>{cfg.phone}</a>
          </div>
        </div>
      </div>
      <ol className="planning">
        <li>قطعه، شعر و مخاطب رو مرور می‌کنیم.</li>
        <li>سناریو، محل ضبط و هزینه رو مشخص می‌کنیم.</li>
        <li>بعد از فیلم‌برداری، نسخهٔ اول تدوین رو باهم می‌بینیم.</li>
      </ol>
      <Brief music services={["ساخت نماهنگ"]} eitaa={cfg.eitaa} />
      <Questions />
    </main>
  );
}
