import { Page } from "@/components/ayar/studio-pages";
import { Catalogue } from "@/components/ayar/archive";
import { publishedProjects } from "@/lib/studio-content";
export const metadata = {
  title: "نمونه‌کارها",
  alternates: { canonical: "/portfolio" },
};
export default async function Portfolio() {
  return (
    <Page title="نمونه‌کارهای عیار">
      <nav className="paths">
        <a href="/nemahang">تماشای نماهنگ‌ها ←</a>
        <a href="/gallery">گالری قاب‌ها ←</a>
      </nav>
      <Catalogue works={await publishedProjects()} />
    </Page>
  );
}
