import { ArrowLeft, Clapperboard, Film, Globe } from "lucide-react";
import { Collaboration, FilmArchive } from "@/components/ayar/cinema";
import { publishedProjects, services } from "@/lib/studio-content";

const icons = [Film, Clapperboard, Globe];

export default async function Home() {
  const works = await publishedProjects();
  const picks = ["117", "87", "123", "112", "85", "81"].map(id =>
    works.find(work => work.id === id)
  ).filter(work => work !== undefined);
  const selected = picks.length >= 4 ? picks : works.slice(0, 6);
  return (
    <main id="main" className="premiere">
      <section className="opening">
        <div className="listener" aria-hidden="true" />
        <div className="studio-wrap opening-inner">
          <div className="credits">
            <h1>تدوین سینمایی<br/>و <em>روایت</em> تصویری</h1>
            <p>از اولین راش تا آخرین برش،<br/>داستانت را با تصویر روایت می‌کنیم.</p>
            <a href="#archive" className="gold-link">مشاهدهٔ نمونه‌کارها <ArrowLeft size={19}/></a>
          </div>
          <nav className="glass" aria-label="خدمات استودیو">
            {services.map(({slug,title}, i) => {
              const Icon = icons[i];
              return <a key={slug} href={'/services/'+slug}><Icon strokeWidth={1.35}/>{title}</a>;
            })}
          </nav>
        </div>
      </section>
      <section className="paper" id="archive">
        <div className="studio-wrap">
          <div className="studio-heading"><h2>پروژه‌های منتخب</h2><a href="/portfolio">آرشیو کامل <ArrowLeft size={17}/></a></div>
          <FilmArchive projects={selected}/>
        </div>
      </section>
      <Collaboration projects={selected.slice(0,4)}/>
      <section className="studio-wrap studio-band studio-heading"><h2>مجلهٔ عیار</h2><a href="/journal">خواندن مجله ←</a></section>
      <section className="studio-wrap studio-band studio-heading"><h2>برای پروژه‌ات صحبت کنیم</h2><a className="gold-link" href="/order">شروع همکاری <ArrowLeft size={18}/></a></section>
    </main>
  );
}
