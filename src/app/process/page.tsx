import { Collaboration } from "@/components/ayar/cinema";
import { Questions, Invitation } from "@/components/ayar/studio-pages";
import { publishedProjects } from "@/lib/studio-content";
export const metadata = {
  title: "فرایند همکاری",
  alternates: { canonical: "/process" },
};
export default async function Process() {
  return (
    <main id="main" className="process-page">
      <Collaboration
        dedicated
        projects={(await publishedProjects()).slice(0, 4)}
      />
      <div className="studio-wrap">
        <Questions />
      </div>
      <Invitation />
    </main>
  );
}
