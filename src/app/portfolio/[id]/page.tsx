import {notFound} from "next/navigation";
import {Page} from "@/components/ayar/studio-pages";
import {publishedProjects,studio} from "@/lib/studio-content";
type Props={params:Promise<{id:string}>};
export async function generateMetadata({params}:Props){
 const {id}=await params;
 return {title:(await publishedProjects()).find(item=>item.id===id)?.title,alternates:{canonical:`/portfolio/${id}`}};
}
export default async function Project({params}:Props){
 const {id}=await params;
 const project=(await publishedProjects()).find(item=>item.id===id);
 if(!project) notFound();
 return <Page title={project.title}>{project.video ? <video className="project-media" poster={project.poster} src={project.media} controls preload="metadata" playsInline/> : <img className="project-media" src={project.media} alt={project.title}/>}<p><a href={studio+"/item.php?id="+id}>پروندهٔ اثر در آرشیو عیار ←</a></p></Page>;
}

