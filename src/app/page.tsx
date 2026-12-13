import {
  ServicesList,
  JournalLinks,
  Invitation,
} from "@/components/ayar/studio-pages";
import { ArrowLeft, Clapperboard, Film, Globe } from "lucide-react";
import { Collaboration, FilmArchive } from "@/components/ayar/cinema";
import { publishedProjects, services } from "@/lib/studio-content";

const icons = [Film, Clapperboard, Globe];

export default async function Home() {
  const works = await publishedProjects();
  const picks = ["117", "87", "81", "85", "123", "62"]
    .map((id) => works.find((work) => work.id === id))
    .filter((work) => work !== undefined);
  const selected = picks.length >= 4 ? picks : works.slice(0, 6);
  return (
    <main id="main" className="premiere">
      <section className="opening">
        <div className="listener" aria-hidden="true" />
        <div className="studio-wrap opening-inner">
          <div className="credits">
            <h1>
              تدوین سینمایی
              <br />و <em>روایت</em> تصویری
            </h1>
            <p>
              از اولین راش تا آخرین برش،
              <br />
              داستانت را با تصویر روایت می‌کنیم.
            </p>
            <a href="#archive" className="gold-link">
              مشاهدهٔ نمونه‌کارها <ArrowLeft size={19} />
            </a>
          </div>
          <nav className="glass" aria-label="خدمات استودیو">
            {services.map(({ slug, title }, i) => {
              const Icon = icons[i];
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
          <a href="/services">همهٔ خدمات ←</a>
        </div>
        <ServicesList />
      </section>
      <section className="feature music-video studio-wrap">
        <div>
          <h2>نماهنگ‌های عیار</h2>
          <p>از «شب‌های جمعه» تا «مثل حسین» را در فهرست پخش عیار ببین.</p>
          <a className="gold-link" href="/nemahang">
            تماشای نماهنگ‌ها ←
          </a>
        </div>
      </section>
      <Collaboration projects={works.slice(5, 9)} />
      <div className="studio-wrap paths">
        <a href="/process">جزئیات همکاری و پرسش‌ها ←</a>
        <a href="/about">آشنایی با محزا ←</a>
      </div>
      <section className="paper reading">
        <div className="studio-wrap">
          <div className="studio-heading">
            <h2>مجلهٔ عیار</h2>
            <a href="/journal">فهرست مطالب ←</a>
          </div>
          <JournalLinks />
        </div>
      </section>
      <Invitation />
    </main>
  );
}
