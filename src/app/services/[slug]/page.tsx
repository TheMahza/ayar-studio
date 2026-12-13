import Link from "next/link";
import {notFound} from "next/navigation";
import {Page} from "@/components/ayar/studio-pages";
import {services} from "@/lib/studio-content";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return services.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params;const service=services.find(item=>item.slug===slug);return {title:service?.title,description:service?.intro,alternates:{canonical:`/services/${slug}`}}}
export default async function Service({params}:Props){
 const {slug}=await params;
 const service=services.find(item=>item.slug===slug);
 if(!service)notFound();
 return <Page title={service.title}><p>{service.intro}</p><h2>برای شروع چه بفرستم؟</h2><p>{service.inputs}</p><p><Link href="/process">فرایند همکاری ←</Link></p><Link className="studio-button" href="/order">ثبت درخواست {service.title} ←</Link></Page>;
}
