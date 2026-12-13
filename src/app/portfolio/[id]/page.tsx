import { Player } from "@/components/ayar/player";
import { notFound } from "next/navigation";
import { Page } from "@/components/ayar/studio-pages";
import { publishedProjects } from "@/lib/studio-content";
type Props = { params: Promise<{ id: string }> };
export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  return {
    title: (await publishedProjects()).find((item) => item.id === id)?.title,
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
      <nav className="paths">
        <a href="/portfolio">آرشیو آثار</a>
        <a href={"/portfolio/" + next.id}>اثر بعدی، {next.title} ←</a>
      </nav>
    </Page>
  );
}
