import { createElement as h } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpLeft, Clapperboard, Film, Layers, Palette, Sparkles, Send } from "lucide-react";
import { CREATOR_PROJECTS, NEMAHANG_ARCHIVE } from "@/data/creator";

const DISCIPLINES = [
  { icon: Clapperboard, title: "فیلم‌سازی و تصویربرداری", copy: "توجه به قاب، لحظه و آن‌چه بیرون از کادر اتفاق می‌افتد؛ از تجربه تصویربرداری تا ساخت روایت.", tag: "FILM" },
  { icon: Film, title: "تدوین و روایت ویدئویی", copy: "پیدا کردن ریتم میان نماها، صدا و تصویر؛ تدوین به‌عنوان بخشی از روایت، نه فقط کنار هم چیدن پلان‌ها.", tag: "EDIT" },
  { icon: Palette, title: "طراحی گرافیک و چاپ", copy: "پوستر و بروشور با تمرکز بر تایپوگرافی، خوانایی و مسیر نگاه مخاطب.", tag: "DESIGN" },
  { icon: Layers, title: "انیمیشن و تصویر متحرک", copy: "مسیر تخصصی در حال توسعه؛ از تمرین فریم‌به‌فریم تا آزمودن رابطه تصویر و حرکت.", tag: "MOTION" },
];

function actionLink(href, label, className, Icon) {
  return h(Link, { href: href, className: className }, label, Icon ? h(Icon, { size: 16 }) : null);
}

function projectTile(project) {
  return h(Link, { href: "/work#" + project.slug, className: "cr-project-card", key: project.id },
    h("div", { className: "cr-project-top" },
      h("span", null, project.category),
      h("span", null, project.mark)
    ),
    h("div", { className: "cr-project-mark" }, project.mark),
    h("div", { className: "cr-project-bottom" },
      h("div", null, h("h3", null, project.title), h("p", null, project.eyebrow)),
      h("span", { className: "cr-circle-arrow" }, h(ArrowUpLeft, { size: 17 }))
    )
  );
}

export function CreatorHome() {
  return h("div", null,
    h("section", { className: "cr-hero" },
      h("div", { className: "container cr-hero-inner" },
        h("div", { className: "cr-copy" },
          h("p", { className: "cr-eyebrow" }, "محمدحنان زارع ", h("span", null, "/"), " هنرمند چندرسانه‌ای"),
          h("h1", null, "ایده‌ها را به ", h("em", null, "روایت بصری"), " تبدیل می‌کنم."),
          h("p", { className: "cr-lead" }, "من محمدحنان زارع هستم؛ در مسیر فیلم‌سازی، انیمیشن و کارگردانی. از تدوین و تصویربرداری تا طراحی بصری، تلاش می‌کنم ایده‌ها را به آثاری دقیق، خلاق و دیدنی تبدیل کنم."),
          h("p", { className: "cr-quote" }, "«من بین تایم‌لاین تدوین، لایه‌های فتوشاپ، فریم‌های انیمیشن و خط فرمان پایتون زندگی می‌کنم.»"),
          h("div", { className: "cr-actions" },
            actionLink("/work", "دیدن تجربه‌ها", "cr-button cr-button-primary", ArrowLeft),
            actionLink("/about", "مسیر من", "cr-button cr-button-quiet", null)
          ),
          h("div", { className: "cr-meta" },
            h("span", null, "FILMMAKING"), h("i", null),
            h("span", null, "VISUAL STORYTELLING"), h("i", null),
            h("span", null, "ANIMATION")
          )
        ),
        h("div", { className: "cr-artboard", role: "img", "aria-label": "ترکیب تایپوگرافی و نشانه‌های تصویری درباره روایت بصری" },
          h("div", { className: "cr-art-top" },
            h("span", null, "AYAR STUDIO ", h("b", null, "/"), " VISUAL NOTES"),
            h("span", null, "۰۱")
          ),
          h("div", { className: "cr-art-center" },
            h("span", { className: "cr-art-outline" }, "روایت"),
            h("strong", null, "روایت")
          ),
          h("div", { className: "cr-art-strip" },
            h("div", null, h("span", null, "01"), h("b", null, "قاب"), h("i", null)),
            h("div", null, h("span", null, "02"), h("b", null, "صدا"), h("i", null)),
            h("div", null, h("span", null, "03"), h("b", null, "حرکت"), h("i", null))
          ),
          h("div", { className: "cr-art-bottom" },
            h("span", null, "STUDIES IN IMAGE & MOTION"),
            h("span", null, "۱۴۰۵")
          ),
          h("div", { className: "cr-art-stamp" }, "از ایده", h("br"), "تا اثر")
        )
      )
    ),
    h("main", { className: "cr-main" },
      h("section", { className: "cr-section container", id: "work" },
        h("div", { className: "cr-section-head" },
          h("div", null, h("p", { className: "cr-kicker" }, "SELECTED EXPERIENCES ", h("span", null, "—"), " ۰۱"), h("h2", null, "چند تجربه از مسیر من")),
          actionLink("/work", "همه تجربه‌ها", "cr-text-link", ArrowLeft)
        ),
        h("div", { className: "cr-project-grid" }, CREATOR_PROJECTS.slice(0, 3).map(projectTile))
      ),
      h("section", { className: "cr-section cr-disciplines" },
        h("div", { className: "container" },
          h("div", { className: "cr-section-head" },
            h("div", null, h("p", { className: "cr-kicker" }, "FIELDS OF PRACTICE ", h("span", null, "—"), " ۰۲"), h("h2", null, "حوزه‌هایی که در آن‌ها کار می‌کنم"))
          ),
          h("div", { className: "cr-discipline-grid" }, DISCIPLINES.map(function(item, index) {
            return h("article", { className: "cr-discipline", key: item.tag },
              h("div", { className: "cr-discipline-top" }, h(item.icon, { size: 20 }), h("span", null, item.tag)),
              h("span", { className: "cr-discipline-number" }, "۰" + (index + 1)),
              h("h3", null, item.title),
              h("p", null, item.copy)
            );
          }))
        )
      ),
      h("section", { className: "cr-note-section container" },
        h("div", { className: "cr-note-mark" }, h(Sparkles, { size: 22 })),
        h("div", null,
          h("p", { className: "cr-kicker" }, "A NOTE ON MY WORK"),
          h("h2", null, "فناوری برای من ابزار است؛ ", h("em", null, "روایت، مقصد.")),
          h("p", null, "در کنار مسیر هنری، ساخت محصولات دیجیتال و تجربه‌های تعاملی را هم دنبال می‌کنم. دوست دارم ابزارها را فقط مصرف نکنم؛ با آن‌ها چیز تازه‌ای بسازم.")
        ),
        actionLink("/work#bozpoint", "تجربه محصول دیجیتال", "cr-note-link", ArrowLeft)
      ),
      h("section", { className: "cr-cta container" },
        h("p", { className: "cr-kicker" }, "HAVE AN IDEA?"),
        h("h2", null, "روی چه ایده‌ای می‌توانیم ", h("em", null, "کار کنیم؟")),
        h("p", null, "اگر پروژه‌ای در زمینه تصویر، تدوین یا طراحی داری، از همین‌جا شروع کنیم."),
        actionLink("/order", "شروع همکاری", "cr-button cr-button-primary", ArrowLeft)
      )
    )
  );
}

export function CreatorWork() {
  return h("main", { className: "cr-page container" },
    h("header", { className: "cr-page-head" },
      h("p", { className: "cr-kicker" }, "SELECTED WORK ", h("span", null, "—"), " ۰۱"),
      h("h1", null, "اثرها، تجربه‌ها و ", h("em", null, "مسیر ساختن.")),
      h("p", null, "این صفحه به‌جای فهرست بلند مهارت‌ها، چند تجربه را با نقش و جزئیات روشن نشان می‌دهد. پرونده‌هایی که هنوز تصویر یا خروجی قابل انتشار ندارند، عمداً با تصویر ساختگی پر نشده‌اند.")
    ),
    h("div", { className: "cr-work-list" }, CREATOR_PROJECTS.map(function(project, index) {
      return h("article", { className: "cr-work-card", id: project.slug, key: project.id },
        h("div", { className: "cr-work-visual" },
          h("span", { className: "cr-work-index" }, "۰" + (index + 1)),
          h("strong", null, project.mark),
          h("span", { className: "cr-work-visual-caption" }, project.category)
        ),
        h("div", { className: "cr-work-copy" },
          h("p", { className: "cr-kicker" }, project.eyebrow),
          h("h2", null, project.title),
          h("p", null, project.summary),
          h("div", { className: "cr-work-role" }, h("span", null, "نقش من"), h("b", null, project.role)),
          project.period ? h("div", { className: "cr-work-period" }, project.period) : null
        )
      );
    })),
    h("div", { className: "cr-archive-link" },
      h("div", null, h("p", { className: "cr-kicker" }, "VIDEO ARCHIVE"), h("h2", null, "آرشیو نماهنگ‌ها"), h("p", null, "عنوان‌های ثبت‌شده در آرشیو ویدیویی را جداگانه ببین.")),
      actionLink("/films", "رفتن به آرشیو", "cr-button cr-button-primary", ArrowLeft)
    )
  );
}

export function CreatorFilms() {
  return h("main", { className: "cr-page container" },
    h("header", { className: "cr-page-head" },
      h("p", { className: "cr-kicker" }, "VIDEO ARCHIVE ", h("span", null, "—"), " ۰۲"),
      h("h1", null, "اتاق ", h("em", null, "نماهنگ‌ها.")),
      h("p", null, "فهرست آثار ویدیویی ثبت‌شده در آرشیو عیار. برای حفظ پیوستگی با نسخه قبلی سایت، هر عنوان به صفحه جزئیات همان اثر در آرشیو اصلی متصل است.")
    ),
    h("div", { className: "cr-film-list" }, NEMAHANG_ARCHIVE.map(function(film, index) {
      return h("a", { className: "cr-film-row", href: "https://ayarst.ir/item.php?id=" + film.id, target: "_blank", rel: "noopener noreferrer", key: film.id },
        h("span", { className: "cr-film-index" }, String(index + 1).padStart(2, "0")),
        h("strong", null, film.title),
        h("span", { className: "cr-film-open" }, "مشاهده اثر ", h(ArrowUpLeft, { size: 15 }))
      );
    })),
    h("div", { className: "cr-archive-note" }, "پیوندها به آرشیو اصلی عیار باز می‌شوند؛ در این نسخه عنوان‌ها از آرشیو موجود بازیابی شده‌اند و برای هیچ‌کدام نقش یا جزئیات تأییدنشده اضافه نشده است.")
  );
}

export function CreatorAbout() {
  const story = [
    { label: "01 / شروع", title: "از ابزارهای ساده", copy: "طراحی و تدوین را با ابزارهای موبایلی تجربه کردم. آزمون‌وخطا و ساختن با امکانات محدود به من یاد داد که تفاوت یک کار معمولی و خوب، اغلب در جزئیات و کیفیت اجراست." },
    { label: "02 / اسفند ۱۴۰۲", title: "محزا", copy: "محزا را به‌عنوان رسانه‌ای مستقل برای انتشار طراحی‌ها و تدوین‌هایم راه‌اندازی کردم؛ فضایی برای انتخاب، ارائه و شکل‌دادن به زبان بصری شخصی." },
    { label: "03 / تیر ۱۴۰۴", title: "استودیو عیار", copy: "استودیو عیار را برای پیش‌برد پروژه‌های بصری شکل دادم. امروز آن را با ساختار استودیوی فردی و تمرکز بر کیفیت اثر ادامه می‌دهم." },
    { label: "04 / امروز", title: "فیلم‌سازی و انیمیشن", copy: "تمرکز اصلی من فیلم‌سازی، انیمیشن و کارگردانی است. تدوین، تصویربرداری و طراحی گرافیک مهارت‌های پشتیبان این مسیرند و فناوری را به‌عنوان ابزار مکمل دنبال می‌کنم." }
  ];
  return h("main", { className: "cr-page container" },
    h("header", { className: "cr-page-head" },
      h("p", { className: "cr-kicker" }, "ABOUT / THE PATH"),
      h("h1", null, "از کنجکاوی برای ساختن،", h("br"), h("em", null, "تا روایت بصری.")),
      h("p", null, "من محمدحنان زارع هستم؛ هنرمند چندرسانه‌ای در مسیر فیلم‌سازی و انیمیشن. علاقه‌ام به ساختن از تجربه ابزارهای ساده شروع شد و کم‌کم به طراحی، تدوین، تصویربرداری و ساخت پروژه‌های مستقل رسید.")
    ),
    h("section", { className: "cr-about-story" }, story.map(function(item, index) {
      return h("article", { key: index },
        h("span", null, item.label), h("h2", null, item.title), h("p", null, item.copy)
      );
    })),
    h("section", { className: "cr-about-principles" },
      h("p", { className: "cr-kicker" }, "WORKING PRINCIPLES"),
      h("h2", null, "چند اصل که به کارم جهت می‌دهند"),
      h("div", null,
        h("span", null, "روایت پیش از تزئین"),
        h("span", null, "کیفیت همراه با تمام‌کردن"),
        h("span", null, "نقش روشن و اعتبار منصفانه"),
        h("span", null, "یادگیری از راه ساختن")
      )
    ),
    h("div", { className: "cr-archive-link" },
      h("div", null, h("p", { className: "cr-kicker" }, "NEXT STEP"), h("h2", null, "یک ایده برای ساختن داری؟"), h("p", null, "برای شروع همکاری یا گفت‌وگو درباره یک پروژه پیام بده.")),
      actionLink("/order", "ارتباط و همکاری", "cr-button cr-button-primary", ArrowLeft)
    )
  );
}

export function CreatorContact() {
  return h("main", { className: "cr-page container cr-contact-page" },
    h("header", { className: "cr-page-head" },
      h("p", { className: "cr-kicker" }, "START A PROJECT"),
      h("h1", null, "یک ایده داری؟ ", h("em", null, "از همین‌جا شروع کنیم.")),
      h("p", null, "برای شروع، شرح کوتاهی از ایده، نوع خروجی و زمان مدنظرت را بفرست تا درباره مسیر اجرا گفت‌وگو کنیم.")
    ),
    h("section", { className: "cr-contact-card" },
      h("div", { className: "cr-contact-icon" }, h(Send, { size: 25 })),
      h("div", null, h("p", { className: "cr-kicker" }, "PUBLIC STUDIO CONTACT"), h("h2", null, "ارتباط از طریق ایتا"), h("p", null, "پیام خود را برای حساب رسمی استودیو عیار ارسال کن.")),
      h("a", { className: "cr-button cr-button-primary", href: "https://eitaa.com/AyarStudio", target: "_blank", rel: "noopener noreferrer" }, "ارسال پیام ", h(ArrowUpLeft, { size: 16 }))
    ),
    h("p", { className: "cr-contact-note" }, "برای حفظ حریم خصوصی، راه ارتباطی عمومی استودیو در این صفحه قرار گرفته است.")
  );
          }
