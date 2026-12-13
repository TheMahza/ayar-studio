import Link from "next/link";
import { publishedProjects, services, studio } from "@/lib/studio-content";
export function ServicesList() {
 return <div className="service-list">{services.map(service=><Link key={service.slug} href={`/services/${service.slug}`}><h3>{service.title}</h3><p>{service.intro}</p><span aria-hidden>←</span></Link>)}</div>;
}
export async function Projects({limit}: {limit?:number}) {
 const projects=(await publishedProjects()).slice(0,limit);
 return projects.length ? <div className="work-reel">{projects.map(project=><Link key={project.id} href={`/portfolio/${project.id}`}>
 {project.video ? <video src={project.media+"#t=0.4"} preload="metadata" muted playsInline aria-hidden/> : <img src={project.media} alt="" loading="lazy"/>}
 <div><h3>{project.title}</h3><span aria-hidden>←</span></div></Link>)}</div> : <p>آرشیو در حال حاضر در دسترس نیست. <a href={studio+"/nemahang"}>آرشیو عیار ←</a></p>;
}
export function Page({title,children}: {title:string;children:React.ReactNode}) {
 return <main className="studio-wrap studio-page" id="main"><h1>{title}</h1>{children}</main>;
}
