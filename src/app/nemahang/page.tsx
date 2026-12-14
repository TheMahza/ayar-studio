import { Page } from "@/components/ayar/studio-pages";
import { Screening } from "@/components/ayar/archive";
import { publishedProjects } from "@/lib/studio-content";
export const metadata = {
  title: "نماهنگ‌ها",
  alternates: { canonical: "/nemahang" },
};
export default async function Films() {
  return (
    <Page title="تماشای نماهنگ‌ها">
      <Screening
        works={(await publishedProjects()).filter((w) => w.video && (w.category==="نماهنگ" || (!w.short&&Number(w.id)<1000)))}
      />
      <nav className="paths">
        <a href="/order/music-video">ساخت نماهنگ برای قطعهٔ شما ←</a>
        <a href="/portfolio">همهٔ نمونه‌کارها ←</a>
      </nav>
    </Page>
  );
}
