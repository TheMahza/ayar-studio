import {Schema} from "@/lib/schema";import {CuttingRoom,ServiceOptions} from "@/components/ayar/cutting-room";
import { notFound, permanentRedirect } from "next/navigation";
import { editionsList as services, publishedProjects } from "@/lib/studio-content";
import { settings } from "@/lib/desk";
import { ArrowLeft, ArrowUpLeft } from "lucide-react";
import { Frame } from "@/components/ayar/cinema";
const editions = [
  {
    title: "کدام لحظه باید بماند؟",
    action: "سفارش تدوین ویدیو",
    image: "81",
    lead: "راش‌ها رو گرفتی و هنوز نمی‌دونی از کجا شروع کنی؟ از بین برداشت‌ها لحظه‌های اصلی رو انتخاب می‌کنیم و اولین برش رو با ریتمی می‌چینیم که به قصه‌ات می‌خوره.",
    steps: [
      [
        "انتخاب و چیدمان",
        "اول نسخه‌ای از برش‌های اصلی رو می‌بینی تا قبل از رفتن سراغ جزئیات، دربارهٔ ترتیب نماها و زمان فیلم تصمیم بگیریم.",
      ],
      [
        "رنگ و موشن‌گرافیک",
        "نور و رنگ نماها رو هماهنگ می‌کنیم. اگر جایی به معرفی آدم‌ها، زیرنویس یا تیتراژ متحرک نیاز باشه، اون رو هم توی همین مرحله طراحی می‌کنیم.",
      ],
      [
        "نسخه‌های انتشار",
        "کادر عمودی گوشی با پردهٔ سالن فرق داره. برای هر خروجی، جای نوشته‌ها و نقطهٔ تمرکز تصویر رو جدا بررسی می‌کنیم.",
      ],
    ],
    ids: ["81", "85", "79"],
  },
  {
    title: "این قطعه چه تصویری داره؟",
    action: "برای قطعه‌ام نماهنگ می‌خوام",
    image: "87",
    lead: "گاهی همهٔ قصه توی نگاه یکی از بچه‌های گروه سروده. گاهی هم باید از صحنهٔ اجرا فاصله بگیریم. قطعه رو می‌شنویم و باهم تصمیم می‌گیریم کجای شعر رو چطور نشون بدیم.",
    steps: [
      [
        "از شعر تا سناریو",
        "متن و نسخهٔ اولیهٔ قطعه رو بفرست. بخش‌های روایی، اجرای گروه و لحظه‌هایی رو که به نمای نزدیک نیاز دارن مشخص می‌کنیم.",
      ],
      [
        "روز تصویربرداری",
        "پیش از ضبط، لوکیشن، تعداد نفرات و ترتیب نماها رو مرور می‌کنیم تا گروه بدونه هر بخش چه اجرایی می‌خواد.",
      ],
      [
        "تدوین روی قطعه",
        "نماها رو با اجرا هماهنگ می‌کنیم، نسخهٔ اول رو می‌بینی و بعد از بازبینی، اصلاح رنگ و نوشته‌های پایانی رو انجام می‌دیم.",
      ],
    ],
    ids: ["117", "87", "123"],
  },
  {
    title: "مخاطبت از کجا شروع کنه؟",
    action: "سفارش طراحی سایت",
    image: "117",
    lead: "ممکنه هدف سایتت گرفتن سفارش باشه یا نمایش سال‌ها کار. اول مسیر کسی رو می‌چینیم که برای اولین بار با گوشی وارد صفحه می‌شه.",
    steps: [
      [
        "نقشهٔ صفحه‌ها",
        "با مرور محتوا و نیازهای مخاطبت، مسیر رسیدن از صفحهٔ اول به نمونه‌کار، مقاله یا تماس رو مشخص می‌کنیم.",
      ],
      [
        "طراحی فارسی",
        "چیدمان راست‌به‌چپ، فونت، رنگ و فاصله‌ها رو روی گوشی و دسکتاپ می‌سنجیم. قبل از توسعه، ساختار صفحهٔ اصلی رو باهم مرور می‌کنیم.",
      ],
      [
        "توسعه و تحویل",
        "فرم‌ها، بخش مدیریت و نمایش رسانه رو بر اساس نیاز پروژه پیاده می‌کنیم. در پایان، مسیرهای مهم رو امتحان می‌کنیم و نحوهٔ به‌روزرسانی محتوا رو مرور می‌کنیم.",
      ],
    ],
    ids: [],
  },
  {
    title: "از عکسِ اجرا تا فیلمِ پشت صحنه",
    action: "هماهنگی تصویربرداری",
    image: "123",
    lead: "در تهران و کرج برای عکاسی و فیلم‌برداری اجرا، رویداد و پشت صحنه همراهت هستم. از قبل مشخص می‌کنیم کدوم لحظه‌ها فقط یک بار اتفاق می‌افتن.",
    steps: [
      [
        "قبل از برنامه",
        "زمان‌بندی، آدرس و شرایط نور رو بررسی می‌کنیم و فهرستی از عکس‌ها و نماهای ضروری می‌نویسیم.",
      ],
      [
        "روز اجرا",
        "از نمای باز فضا تا جزئیات اجرا و واکنش تماشاگرها، با توجه به نیازت عکس، ویدیو یا هر دو رو ثبت می‌کنیم.",
      ],
      [
        "بعد از ضبط",
        "دربارهٔ انتخاب عکس‌ها، تحویل راش یا تدوین یک گزارش کوتاه از برنامه، قبل از شروع توافق می‌کنیم.",
      ],
    ],
    ids: [],
  },
  {
    title: "پوسترت از دور هم خواناست؟",
    action: "سفارش طراحی گرافیک",
    image: "62",
    lead: "اول مشخص می‌کنیم کجا قراره طرحت دیده بشه؛ روی دیوار، روی جلد یا توی چند ثانیه اسکرول با گوشی. اندازه و ترتیب نوشته‌ها از همین‌جا شکل می‌گیره.",
    steps: [
      [
        "متن و هویت",
        "نشان، متن نهایی و نمونه‌های دلخواهت رو مرور می‌کنیم تا لحن و اولویت اطلاعات روشن باشه.",
      ],
      [
        "طرح اولیه",
        "برای پوستر، نشانه یا جلد، ترکیب تصویر و حروف رو در اندازهٔ واقعی بررسی می‌کنیم.",
      ],
      [
        "آماده‌سازی فایل",
        "خروجی چاپی رو با ابعاد چاپخانه و نسخهٔ دیجیتال رو با اندازهٔ مورد نیاز پلتفرم هماهنگ می‌کنیم.",
      ],
    ],
    ids: [],
  },
];
type Props = { params: Promise<{ slug: string }> };
const serviceAnswers: Record<string, Array<[string, string]>> = {
  "music-video": [
    ["هزینه ساخت نماهنگ چطور مشخص می‌شود؟", "مدت قطعه، تعداد لوکیشن و نفرات، روزهای فیلم‌برداری و تعداد خروجی‌ها روی هزینه اثر می‌گذارند. قطعه و ایده‌ات را بفرست تا قبل از شروع دربارهٔ محدودهٔ کار و برآورد صحبت کنیم."],
    ["برای سفارش ساخت نماهنگ قطعه باید نهایی باشد؟", "برای گفت‌وگو و سناریوی اولیه می‌شود با نسخهٔ راهنما شروع کرد. قبل از ضبط نماهای لب‌خوانی، نسخه‌ای لازم است که ریتم و زمان‌بندی‌اش با خروجی نهایی یکی باشد."],
    ["از فیلم‌های موجود هم می‌شود نماهنگ ساخت؟", "اگر فایل‌ها کیفیت کافی داشته باشند و اجازهٔ انتشارشان را داشته باشی، می‌توانیم اول نماهای موجود را مرور کنیم و برای بخش‌هایی که تصویر کم دارند تصمیم بگیریم."],
  ],
  graphic: [
    ["برای سفارش طراحی گرافیک چی بفرستم؟", "نوع اثر، متن نهایی، ابعاد، محل انتشار، لوگو و نمونه‌های مدنظرت را بفرست. برای چاپ یا تبلیغ روی چند رسانه، اندازهٔ هر خروجی را جداگانه مشخص کن."],
    ["پوستر چاپی و نسخهٔ استوری چه فرقی دارند؟", "در چاپ، اندازهٔ نهایی و الزامات چاپخانه تعیین‌کننده‌اند. برای استوری، خوانایی روی گوشی و فاصلهٔ نوشته‌ها از کنترل‌های برنامه مهم است. هر دو خروجی را می‌شود از ابتدا در سفارش مشخص کرد."],
  ],
};
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = services.find((s) => s.slug === slug);
  if (!item) notFound();
  const canonical = slug === "music-video"
    ? "/services/video-editing/music-video"
    : "/services/" + slug;
  const title = slug === "music-video" ? "ساخت نماهنگ و موزیک‌ویدیو" : item.title;
  const description = slug === "music-video"
    ? "ساخت موزیک‌ویدیو و نماهنگ از ایده و سناریو تا تصویربرداری و تدوین. نمونه‌کارهای استودیو عیار را ببینید و سفارش ثبت کنید."
    : item.intro;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical },
  };
}
export default async function Service({ params }: Props) {
  const { slug } = await params;
  if (slug === "motion") permanentRedirect("/services/video-editing");
  const i = services.findIndex((s) => s.slug === slug);
  if (i < 0) notFound();
  const item = services[i],
    page = editions[i],
    works = await publishedProjects();
  const order = i === 1 ? "/order/music-video" : "/order?service=" + slug;
  const examples = page.ids
    .map((id) => works.find((w) => w.id === id))
    .filter((w) => !!w);
  const button = (
    <a className="commission" href={order}>
      {page.action}
      <ArrowUpLeft size={21} />
    </a>
  );
  return (
    <main id="main" className={"craft " + slug}>
      <Schema data={{"@type":"Service",name:item.title,description:item.intro,provider:{"@id":"https://ayarst.ir/#organization"}}}/><section className="studio-wrap craft-opening">
        <div className="craft-copy">
          <a className="rubric" href="/services">
            خدمات عیار
          </a>
          <h1>{slug === "music-video" ? "ساخت نماهنگ و موزیک‌ویدیو" : item.title}</h1>
          <h2>{page.title}</h2>
          <p>{page.lead}</p>
          {button}
        </div>
        {i<2?<CuttingRoom works={works.filter(w=>w.video&&(i===0||w.category==="نماهنگ")).slice(0,6)}/>:<div className="craft-image" aria-hidden="true">{i===2?<div className="browser-proof"><span>ayarst.ir</span><img src="/listener.webp" alt=""/><img src="/uploads/logo-horizontal.png" alt=""/></div>:<div className="letterpress"><span>عـ</span><img src="/uploads/logo-horizontal.png" alt=""/></div>}</div>}
      </section><ServiceOptions slug={slug}/>
      <section className="studio-wrap craft-steps">
        {page.steps.map(([name, body], n) => (
          <article key={name}>
            <small>۰{(n + 1).toLocaleString("fa-IR")}</small>
            <h2>{name}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>
      {examples.length > 0 && (
        <section className="studio-wrap craft-examples">
          <div className="studio-heading">
            <h2>از کارهای عیار</h2>
            <a href={i ? "/nemahang" : "/portfolio"}>
              دیدن همه <ArrowLeft size={15} />
            </a>
          </div>
          <div>
            {examples.map((w) => (
              <Frame project={w} key={w.id} />
            ))}
          </div>
        </section>
      )}
      {serviceAnswers[slug] && (
        <section className="studio-wrap craft-answers" aria-label="پرسش‌های رایج">
          <h2>پرسش‌های رایج</h2>
          {serviceAnswers[slug].map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </section>
      )}
      <section className="paper craft-close">
        <div className="studio-wrap">
          <div>
            <h2>برای شروع چی بفرستم؟</h2>
            <p>{item.inputs}</p>
          </div>
          <div>
            {button}
            <a href={"tel:" + settings().phone}>{settings().phone}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
