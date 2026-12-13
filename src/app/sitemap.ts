import type {MetadataRoute} from "next";
import {services,studio,publishedProjects} from "@/lib/studio-content";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{
 const pages=["","/services","/portfolio","/nemahang","/about","/journal","/journal/studio","/journal/origin","/gallery","/process","/order",...services.map(({slug})=>"/services/"+slug),...(await publishedProjects()).map(({id})=>"/portfolio/"+id)];
 return pages.map(path=>({url:studio+path}));
}
