import { Collaboration } from "@/components/ayar/cinema";
import { Questions, Invitation } from "@/components/ayar/studio-pages";
import { publishedProjects } from "@/lib/studio-content";
export const metadata = {
  title: "فرایند همکاری",
  alternates: { canonical: "/process" },
};
export default async function Process() {
  const works = await publishedProjects();
  return (
    <main id="main" className="process-page">
      <Collaboration
        dedicated
        projects={[
          ...works.filter((w) => !w.video),
          ...works.filter((w) => w.video),
        ].slice(0, 8)}
      />
      <div className="studio-wrap">
        <Questions />
      </div>
      <Invitation />
    </main>
  );
}
