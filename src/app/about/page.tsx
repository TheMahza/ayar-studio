import { settings } from "@/lib/desk";
import { ArrowLeft, Phone } from "lucide-react";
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
        </div>
        <div className="contact-sheet" aria-hidden="true">
          {["117", "81", "62", "87"].map((id) => (
            <img key={id} src={"/stills/" + id + ".jpg"} alt="" />
          ))}
        </div>
      </section>
      <section className="paper">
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
            <p>
              بچگی‌ام بین نقاشی، گریم، تصویربرداری و خیال کارگردانی گذشت. اولین
              تدوین‌هام رو با گوشی انجام دادم. آموزش این‌شات رو از آپارات دنبال
              می‌کردم و هر چیزی رو که می‌دیدم، روی فیلم‌های خودم امتحان می‌کردم.
            </p>
            <p>
              بعد رفتم سراغ فتوشاپ و پریمیر. کم‌کم فیلم‌برداری هم به کارم اضافه
              شد. توی «به نام پدر»، یکی از اولین پروژه‌های جدی‌ام، هم پشت دوربین
              بودم و هم پای تدوین.
            </p>
            <p>
              عیار رو اول به‌صورت تیمی شروع کردیم. برای همین وقتی از روزهای اولش حرف می‌زنم، می‌گم «ما». امروز وقتی از همین سایت برای پروژه‌ات پیام می‌دی، خودم، محمدحنان، طرف گفت‌وگوت هستم.</p><p>در این مسیر با آستان مقدس امامزاده روح‌الله حسنی (ع)، مؤسسهٔ تخصصی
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
