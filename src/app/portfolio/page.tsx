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
      <section className="showroom">
        <Catalogue works={await publishedProjects()} />
      </section>
    </Page>
  );
}
