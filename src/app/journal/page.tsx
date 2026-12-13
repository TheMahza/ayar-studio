import {Page} from "@/components/ayar/studio-pages";
import {studio} from "@/lib/studio-content";
export const metadata={title:"مجلهٔ عیار",alternates:{canonical:"/journal"}};
export default function Journal(){return <Page title="مجلهٔ عیار"><h2><a href={studio+"/blog/post/about"}>معرفی کامل استودیو ←</a></h2><a className="studio-button" href={studio+"/blog/"}>فهرست مقاله‌ها ←</a></Page>}

