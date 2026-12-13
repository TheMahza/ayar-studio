import { Page } from "@/components/ayar/studio-pages";
import { Frame } from "@/components/ayar/cinema";
import { publishedProjects } from "@/lib/studio-content";
export const metadata = {
  title: "گالری قاب‌ها",
  alternates: { canonical: "/gallery" },
};
export default async function Gallery() {
  return (
    <Page title="قاب‌هایی از فیلم‌ها">
      <p>
        هر کدام از این لحظه‌ها را که انتخاب کنی، می‌توانی فیلم کاملش را ببینی.
      </p>
      <div className="wall">
        {(await publishedProjects()).map((w) => (
          <Frame key={w.id} project={w} />
        ))}
      </div>
    </Page>
  );
}
