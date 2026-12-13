import Link from "next/link";
import { Projects, ServicesList } from "@/components/ayar/studio-pages";
export default function Home() {
 return <main id="main">
 <section className="studio-hero"><div className="studio-wrap hero-layout"><div><h1>تدوین و روایت <em>تصویری</em></h1><p>برای برندها و هنرمندان ویدیو تدوین می‌کنیم، نماهنگ می‌سازیم و وب‌سایت طراحی می‌کنیم.</p><Link className="studio-button" href="/portfolio">مشاهدهٔ نمونه‌کارها ←</Link></div><div className="studio-lens" aria-hidden="true"><i/></div></div></section>
 <section className="studio-paper"><div className="studio-wrap"><div className="studio-heading"><h2>پروژه‌های منتخب</h2><Link href="/portfolio">همهٔ نمونه‌کارها ←</Link></div><Projects limit={4}/></div></section>
 <section className="studio-wrap studio-band"><h2>خدمات استودیو</h2><ServicesList/></section>
 <section className="studio-wrap studio-band studio-heading"><div><h2>از گفت‌وگو تا تحویل</h2><p>اول دربارهٔ مخاطب و کاربرد اثر حرف می‌زنیم. بعد محدودهٔ کار و مراحل بازبینی را مشخص می‌کنیم.</p></div><Link className="studio-button" href="/process">فرایند همکاری ←</Link></section>
 <section className="studio-wrap studio-band studio-heading"><h2>مجلهٔ عیار</h2><Link href="/journal">خواندن مجله ←</Link></section>
 <section className="studio-wrap studio-band studio-heading"><h2>برای پروژه‌ات صحبت کنیم</h2><Link className="studio-button" href="/order">شروع همکاری ←</Link></section>
 </main>;
}
