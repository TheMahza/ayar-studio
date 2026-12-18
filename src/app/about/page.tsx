import { settings } from "@/lib/desk";
import { ArrowLeft, Phone } from "lucide-react";
import { StoryChapters } from "@/components/ayar/story-chapters";
export const metadata = {
  title: "محمدحنان زارع | محزا",
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <main id="main" className="profile">
      <section className="studio-wrap profile-open">
        <div>
          <a className="rubric" href="/">
            بنیان‌گذار استودیو عیار
          </a>
          <h1>محمدحنان زارع</h1>
          <h2>
            منو به اسم <em>محزا</em> می‌شناسن.
          </h2>
          <p>{settings().about}</p>
          <a className="gold-link" href="/portfolio">
            کارهایی که ساختم <ArrowLeft size={18} />
          </a>
          <a className="story-jump" href="#story">داستان من ↓</a>
        </div>
        <div className="contact-sheet" aria-hidden="true">
          {["117", "81", "62", "87"].map((id) => (
            <img key={id} src={"/stills/" + id + ".jpg"} alt="" />
          ))}
        </div>
      </section>
      <section className="paper" id="story">
        <div className="studio-wrap biography">
          <div>
            <span className="rubric">پشت دوربین</span>
            <h2>
              از تدوین روی گوشی{" "}
              <br />
              تا ساختن عیار
            </h2>
          </div>
          <div>
            <StoryChapters />
            <p>
              در این مسیر با آستان مقدس امامزاده روح‌الله حسنی (ع)، مؤسسهٔ تخصصی
              سرود سینوا و مجموعهٔ تربیتی بچه‌های حضرت صدیقه همکاری کردم.
            </p>
            <a href="/blog/origin">داستان شکل‌گیری عیار ←</a>
          </div>
        </div>
      </section>
      <section className="studio-wrap bio-lines">
        <h2>این روزها روی چه چیزهایی کار می‌کنم؟</h2>
        <h3>فیلم و طراحی</h3>
        <p>
          اسفند ۱۴۰۲ رسانهٔ هنری محزا رو راه انداختم و تیر ۱۴۰۴ استودیو عیار رو.
          اینجا از ایده‌پردازی و فیلم‌برداری تا تدوین و طراحی پوستر، درگیر
          بخش‌های مختلف یک پروژه می‌شم.
        </p>
        <h3>انیمیشن</h3>
        <p>
          هنرجوی انیمیشنم و دارم با TVPaint کار می‌کنم. توی تدوین بین برداشت‌ها
          انتخاب می‌کنم، اما اینجا باید حرکت رو فریم به فریم بسازم.
        </p>
        <h3>برنامه‌نویسی</h3>
        <p>
          کنار کارهای تصویری، سایت، اپلیکیشن و بازی می‌سازم. یکی از تجربه‌هام
          ساخت BozPoint با ۳۰ هزار کاربره.
        </p>
        <nav className="next-paths">
          <a href="/order">گفت‌وگو با من ←</a>
          <a href={"tel:" + settings().phone}>
            <Phone size={17} />
            <bdi dir="ltr">{settings().phone}</bdi>
          </a>
        </nav>
      </section>
    </main>
  );
}
