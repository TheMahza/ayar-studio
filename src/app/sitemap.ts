import { articles } from "@/lib/desk";
import type { MetadataRoute } from "next";
import { services, studio, publishedProjects } from "@/lib/studio-content";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [
    "",
    "/services",
    "/portfolio",
    "/nemahang",
    "/about",
    "/journal",
    ...articles().map((a) => "/journal/" + a.id),
    "/process",
    "/order",
    "/order/music-video",
    "/privacy",
    ...services.map(({ slug }) => "/services/" + slug),
    ...(await publishedProjects()).map(({ id }) => "/portfolio/" + id),
  ];
  return pages.map((path) => ({ url: studio + path }));
}
