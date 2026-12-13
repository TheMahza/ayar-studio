import { Collaboration } from "@/components/ayar/cinema";
import { publishedProjects } from "@/lib/studio-content";

export const metadata = {title:"فرایند همکاری", alternates:{canonical:"/process"}};

export default async function Process() {
  const projects = await publishedProjects();
  return <main id="main">
    <Collaboration projects={projects.slice(0,4)}/>
    <div className="studio-wrap studio-band"><a className="gold-link" href="/order">شروع همکاری ←</a></div>
  </main>;
}
