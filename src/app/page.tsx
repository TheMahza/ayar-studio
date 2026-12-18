import type { Metadata } from "next";
import { Tagline } from "@/components/ayar/tagline";
import { settings } from "@/lib/desk";
import {
  ServicesList,
  JournalLinks,
  Invitation,
} from "@/components/ayar/studio-pages";
import { ArrowLeft, PenTool, Film, Globe, Music } from "lucide-react";
import { Collaboration, FilmArchive } from "@/components/ayar/cinema";
import { publishedProjects, services } from "@/lib/studio-content";

const title = "استودیو عیار | تدوین ویدیو، ساخت نماهنگ و طراحی";
const description = "نمونه‌کارهای استودیو عیار در تدوین ویدیو، ساخت موزیک‌ویدیو و نماهنگ، طراحی گرافیک و طراحی وب‌سایت را ببینید و برای پروژه‌تان سفارش ثبت کنید.";
export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    title,
    description,
    url: "/",
    images: ["/listener.webp"],
  },
};

const homeServices = [
  { slug: "video-editing/music-video", title: "ساخت نماهنگ", icon: Music },
  { ...services[0], icon: Film },
  { ...services[1], icon: PenTool },
  { ...services[2], title: "طراحی وب‌سایت", icon: Globe },
];

export default async function Home() {
  const prefs = settings();
  const works = await publishedProjects();
  const picks = ["117", "62", "81", "85", "123", "87"]
    .map((id) => works.find((work) => work.id === id))
    .filter((work) => work !== undefined);
  const selected = Array.from(
    new Map(
      [
        ...works.filter((w) => prefs.works[w.id]?.featured),
        ...works.filter((w) => !w.video).slice(0, 1),
        ...picks,
        ...works,
      ].map((w) => [w.id, w]),
    ).values(),
  ).slice(0, 6);
  return (
    <main id="main" className="premiere">
      <section className="opening">
        <div
          className="listener"
          style={
            prefs.hero
              ? {
                  backgroundImage:
                    "linear-gradient(270deg,#100f0ecc,transparent),url(" +
                    prefs.hero +
                    ")",
                }
              : undefined
          }
          aria-hidden="true"
        />
        <div className="studio-wrap opening-inner">
          <div className="credits">
            <h1>
              {prefs.heading}
              <br />
              {prefs.subheading.split(" ").slice(0, -1).join(" ")}{" "}
              <em>{prefs.subheading.split(" ").at(-1)}</em>
            </h1>
            <Tagline lead={prefs.lead} />
            <div className="home-actions">
              <a href="/order" className="gold-link">ثبت سفارش <ArrowLeft size={18} /></a>
              <a href="#archive" className="home-work-link">نمونه‌کارها ↓</a>
            </div>
          </div>
          <nav className="glass" aria-label="خدمات استودیو">
            {homeServices.map(({ slug, title, icon: Icon }) => {
              return (
                <a key={slug} href={"/services/" + slug}>
                  <Icon strokeWidth={1.35} />
                  {title}
                </a>
              );
            })}
          </nav>
        </div>
      </section>
      <section className="paper" id="archive">
        <div className="studio-wrap">
          <span className="rubric">انتخاب سردبیر</span>
          <div className="studio-heading">
            <h2>پروژه‌های شاخص</h2>
            <a href="/portfolio">
              آرشیو کامل <ArrowLeft size={17} />
            </a>
          </div>
          <FilmArchive projects={selected} />
        </div>
      </section>
      <section className="studio-wrap offerings">
        <div className="studio-heading">
          <h2>خدمات استودیو</h2>
          <a href="/services">جزئیات خدمات ←</a>
        </div>
        <ServicesList />
      </section>
      <Collaboration
        projects={[
          ...works.filter((w) => !w.video),
          ...works.filter((w) => w.video),
        ].slice(0, 8)}
      />
      <nav className="studio-wrap next-paths">
        <a href="/process">
          مراحل همکاری <ArrowLeft size={17} />
        </a>
        <a href="/about">
          دربارهٔ من <ArrowLeft size={17} />
        </a>
      </nav>
      <section className="paper reading">
        <div className="studio-wrap">
          <div className="studio-heading">
            <h2>بلاگ عیار</h2>
            <a href="/blog">فهرست مطالب ←</a>
          </div>
          <JournalLinks />
        </div>
      </section>
      <Invitation />
    </main>
  );
}
