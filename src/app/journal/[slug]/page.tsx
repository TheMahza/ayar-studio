import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
const stories = [
  {
    slug: "origin",
    title: "استودیو عیار چگونه ایجاد شد؟",
    image: "117",
    sections: [
      [
        "اولین تایم‌لاین من",
        "تدوین رو با این‌شات، روی گوشی یاد گرفتم. آموزش‌های آپارات رو می‌دیدم و همون‌جا امتحان می‌کردم. چند ماه بعد، برای اینکه دستم توی تدوین و طراحی بازتر باشه، رفتم سراغ کامپیوتر و یادگیری پریمیر و فتوشاپ.",
      ],
      [
        "وقتی دوربین هم دست خودم بود",
        "«به نام پدر» از اولین پروژه‌های جدی من بود. هم فیلم گرفتم و هم تدوین کردم. وقتی خودت پشت دوربین باشی و بعد بشینی پای تدوین، خیلی زود می‌فهمی کجا جای یک نمای نزدیک خالیه یا چقدر خوب می‌شد اگر انتهای یک برداشت چند ثانیه بیشتر ضبط می‌شد.",
      ],
      [
        "از محزا تا عیار",
        "اسفند ۱۴۰۲ محزا رو به‌عنوان رسانهٔ هنری خودم راه انداختم. در ادامهٔ کار با گروه‌های سرود و مجموعه‌های فرهنگی، تجربهٔ فیلم‌برداری، طراحی و تدوین کنار هم قرار گرفت. تیر ۱۴۰۴ استودیو عیار رو راه انداختم. امروز هم بعضی از پروژه‌ها از یک فایل موسیقی شروع می‌شن و بعضی از یک پوشه راش.",
      ],
    ],
  },
  {
    slug: "studio",
    title: "معرفی کامل استودیو عیار",
    image: "87",
    sections: [
      [
        "وقتی راش‌ها آماده‌اند",
        "اگر فیلم ضبط شده، اولین سؤال من اینه که مخاطب قراره کجا اون رو ببینه. برای کلیپی که توی گوشی دیده می‌شه و ویدیویی که قراره روی پردهٔ سالن پخش بشه، اندازهٔ نوشته‌ها و حتی انتخاب قاب فرق می‌کنه. بعد از مرور راش‌ها، نوبت چیدن نماها، اصلاح رنگ و آماده‌کردن خروجیه.",
      ],
      [
        "وقتی فقط یک قطعه داریم",
        "برای نماهنگ، اول قطعه و متنش رو مرور می‌کنیم. کجا اجرای گروه رو ببینیم؟ کجا قصه رو دنبال کنیم؟ جواب این سؤال‌ها کمک می‌کنه سناریو و فهرست نماها رو قبل از روز فیلم‌برداری آماده کنیم.",
      ],
      [
        "آنچه کنار فیلم می‌آید",
        "گاهی یک اجرا به پوستر، عنوان متحرک یا نسخه‌ای کوتاه برای انتشار در شبکه‌های اجتماعی هم احتیاج داره. در عیار برای این بخش‌ها هم طراحی می‌کنم. اگر مجموعه به جایی برای معرفی خودش و نمایش آرشیو آثارش نیاز داشته باشه، طراحی و توسعهٔ سایت هم یکی از خدمات استودیوئه.",
      ],
    ],
  },
];
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return stories.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title: stories.find((s) => s.slug === slug)?.title,
    alternates: { canonical: "/journal/" + slug },
  };
}
export default async function Story({ params }: Props) {
  const { slug } = await params;
  const article = stories.find((s) => s.slug === slug);
  if (!article) notFound();
  const next = stories[slug === "origin" ? 1 : 0];
  return (
    <main id="main" className="studio-wrap studio-page article-view">
      <nav className="paths">
        <a href="/journal">
          <ArrowRight size={17} />
          مجلهٔ عیار
        </a>
        <a href="/">خانه</a>
      </nav>
      <article>
        <h1>{article.title}</h1>
        <a className="rubric" href="/about">
          محمدحنان زارع
        </a>
        <img src={"/stills/" + article.image + ".jpg"} alt="" />
        {article.sections.map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </article>
      <nav className="next-paths">
        <a href="/journal">فهرست مطالب</a>
        <a href={"/journal/" + next.slug}>{next.title} ←</a>
      </nav>
    </main>
  );
}
