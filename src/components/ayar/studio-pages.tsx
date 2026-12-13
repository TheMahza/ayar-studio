import {FilmArchive} from "./cinema";
import Link from "next/link";
import { publishedProjects, services } from "@/lib/studio-content";
export function ServicesList() {
 return <div className="service-list">{services.map(service=><Link key={service.slug} href={`/services/${service.slug}`}><h3>{service.title}</h3><p>{service.intro}</p><span aria-hidden>←</span></Link>)}</div>;
}
export async function Projects({limit}: {limit?:number}) {
 const projects=(await publishedProjects()).slice(0,limit);
 return <FilmArchive projects={projects}/>;
}
export function Page({title,children}: {title:string;children:React.ReactNode}) {
 return <main className="studio-wrap studio-page" id="main"><h1>{title}</h1>{children}</main>;
}

