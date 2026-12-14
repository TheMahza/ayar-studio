import {Schema} from "@/lib/schema";
import { Player } from "@/components/ayar/player";
import { notFound } from "next/navigation";
import { Page } from "@/components/ayar/studio-pages";
import { publishedProjects } from "@/lib/studio-content";
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const w=(await publishedProjects()).find(item=>item.id===id);if(!w)notFound();const description=w.description||w.category+" «"+w.title+"» در آرشیو استودیو عیار";return {title:w.title,description,openGraph:{title:w.title,description,url:"/portfolio/"+id,images:w.poster?[w.poster]:[]},
    alternates: { canonical: `/portfolio/${id}` },
  };
}
export default async function Project({ params }: Props) {
  const { id } = await params;
  const works = await publishedProjects();
  const project = works.find((item) => item.id === id);
  if (!project) notFound();
  const next = works[(works.indexOf(project) + 1) % works.length];
  return (
    <Page title={project.title}>
      {project.video ? (
        <Player
          id={project.id}
          src={project.media}
          poster={project.poster}
          title={project.title}
        />
      ) : (
        <img
          className="project-media"
          src={project.media}
          alt={project.title}
        />
      )}
      <Schema data={{"@type":"CreativeWork",name:project.title,genre:project.category,url:"https://ayarst.ir/portfolio/"+id,description:project.description||undefined,image:project.poster||undefined,creator:{"@id":"https://ayarst.ir/#organization"}}}/><h2>{project.category}</h2><p style={{whiteSpace:"pre-wrap"}}>{project.description}</p><nav className="paths">
        <a href="/portfolio">آرشیو آثار</a>
        <a href={"/portfolio/" + next.id}>اثر بعدی، {next.title} ←</a>
      </nav>
    </Page>
  );
}
