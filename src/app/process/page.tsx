import Link from "next/link";
import {Page} from "@/components/ayar/studio-pages";
export const metadata={title:"فرایند همکاری",alternates:{canonical:"/process"}};
export default function Process(){return <Page title="فرایند همکاری"><ol><li>هدف، مخاطب و مواد اولیه را باهم مرور می‌کنیم.</li><li>محدودهٔ کار، هزینه و زمان پیشنهادی را مشخص می‌کنیم.</li><li>نسخهٔ اولیه را می‌بینی و بازخوردت را می‌دهی.</li><li>فایل نهایی را برای محل انتشار آماده می‌کنیم.</li></ol><Link className="studio-button" href="/order">شروع همکاری ←</Link></Page>}
