import { settings } from "@/lib/desk";
import { Brief } from "@/components/ayar/brief";
import { services } from "@/lib/studio-content";
import { Questions } from "@/components/ayar/studio-pages";
import { Phone, Send } from "lucide-react";
export const metadata = {
  title: "ثبت سفارش",
  alternates: { canonical: "/order" },
};
export default async function Order({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const selected = services.find((s) => s.slug === service);
  return (
    <main id="main" className="studio-wrap studio-page">
      <div className="feature contact">
        <div>
          <a href="/process" className="rubric">
            فرایند همکاری
          </a>
          <h1>{selected ? "سفارش " + selected.title : "از پروژه‌ات بگو"}</h1>
          <p>
            از چیزی که می‌خوای بسازی بگو. یک نمونه، تاریخ انتشار یا حتی چند خط
            دربارهٔ مخاطبت برای شروع کافیه.
          </p>
          <div className="order-actions">
            <a
              className="gold-link"
              href={"https://eitaa.com/" + settings().eitaa}
            >
              <Send size={18} />
              پیام در ایتا
            </a>
            <a href={"tel:" + settings().phone}>
              <Phone size={18} />
              <bdi dir="ltr">{settings().phone}</bdi>
            </a>
          </div>
        </div>
      </div>
      <a className="film-entry" href="/order/music-video">
        سفارش اختصاصی نماهنگ ←
      </a>
      <Brief
        eitaa={settings().eitaa}
        services={[
          ...new Set([
            ...(selected ? [selected.title] : []),
            ...services.map((s) => s.title),
          ]),
        ]}
        openForm={!!selected}
      />
      <nav className="next-paths">
        <a href="/services">انتخاب خدمت ←</a>
        <a href="/about">دربارهٔ من ←</a>
      </nav>
      <Questions />
    </main>
  );
}
