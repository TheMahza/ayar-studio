import Link from "next/link";
import {Page} from "@/components/ayar/studio-pages";
export const metadata={title:"دربارهٔ عیار",alternates:{canonical:"/about"}};
export default function About(){return <Page title="دربارهٔ استودیو عیار"><p>عیار استودیوی تدوین، ساخت نماهنگ و طراحی وب به بنیان‌گذاری محمدحنان زارع است.</p><p>مسیر محمدحنان از طراحی و تدوین روی موبایل شروع شد و با تدوین و فیلم‌برداری پروژه‌های فرهنگی ادامه پیدا کرد. در عیار، گفت‌وگو دربارهٔ مخاطب و کاربرد اثر از همان ابتدای پروژه شروع می‌شود.</p><Link className="studio-button" href="/process">روش کار عیار ←</Link></Page>}
