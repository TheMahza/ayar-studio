"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Play, ArrowUpLeft } from "lucide-react";

import { AyarVeil } from "@/components/site/ayar-veil";
import { AyarCursor } from "@/components/site/ayar-cursor";
import { ParticlesCanvas } from "@/components/site/particles-canvas";
import { SpinCanvas } from "@/components/site/spin-canvas";
import { CountUp } from "@/components/site/count-up";
import { Magnetic } from "@/components/site/magnetic";
import { Reveal, LineReveal, staggerChild, staggerParent } from "@/components/site/reveal";
import { ContactForm } from "@/components/site/contact-form";
import { VideoPlayer } from "@/components/site/video-player";
import { videos, type MusicVideo } from "@/data/videos";

const NAV_LINKS = [
  { href: "#videos", label: "نماهنگ‌ها" },
  { href: "#ayar", label: "استودیو عیار" },
  { href: "#bozpoint", label: "BozPoint" },
  { href: "#skills", label: "مهارت‌ها" },
  { href: "#about", label: "درباره" },
  { href: "#contact", label: "تماس" },
];

export default function Home() {
  const [playing, setPlaying] = useState<MusicVideo | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <AyarVeil />
      <AyarCursor />
      <div className="grain" aria-hidden />

      {/* ——— ناوبری ——— */}
      <nav className="fixed inset-x-0 top-0 z-40 flex items-center justify-between px-[clamp(24px,5vw,80px)] py-5 pt-[calc(20px+env(safe-area-inset-top,0px))]">
        <a href="#hero" className="flex items-center gap-2.5 font-sans text-lg font-bold text-paper">
          <span className="size-1.5 rounded-full bg-ember" aria-hidden />
          محمدحنان زارع
        </a>
        <div className="hidden items-center gap-8 text-sm text-paper-dim md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav-link hover:text-paper">
              {l.label}
            </a>
          ))}
        </div>
        <button
          type="button"
          aria-label="منو"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
          className="flex size-11 flex-col items-center justify-center gap-1.5 border border-line md:hidden"
        >
          <span className={`block h-px w-5 bg-paper transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-paper transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* منوی موبایل — تمام‌صفحه */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[35] flex flex-col items-center justify-center gap-8 bg-ink/97 backdrop-blur-sm md:hidden"
          >
            {NAV_LINKS.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 * i, duration: 0.5 }}
                className="font-sans text-3xl font-bold text-paper"
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ——— قهرمان ——— */}
      <header id="hero" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16">
        <ParticlesCanvas className="absolute inset-0 z-[1]" />
        <div
          className="pointer-events-none absolute inset-0 z-[2]"
          aria-hidden
          style={{
            background:
              "radial-gradient(ellipse at 50% 30%, transparent 25%, rgba(8,8,10,0.6) 100%)",
          }}
        />
        <div className="relative z-[3] flex items-start justify-between px-[clamp(24px,5vw,80px)] pt-[calc(120px+env(safe-area-inset-top,0px))]">
          <div className="max-w-[230px] text-sm leading-7 text-paper-dim">
            کریتیو تکنولوژیست
            <br />
            تدوینگر و کارگردان نماهنگ
          </div>
          <div className="text-left text-sm text-paper-dim">
            ایران
            <br />
            ۱۴۰۴
          </div>
        </div>

        <div className="relative z-[3] mt-10 px-[clamp(24px,5vw,80px)]">
          <h1 className="font-sans text-[clamp(2.8rem,10vw,9rem)] font-black leading-[0.95] text-paper">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ yPercent: 110 }}
                animate={{ yPercent: 0 }}
                transition={{ delay: 1.8, duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
              >
                محمدحنان زارع
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ yPercent: 110 }}
                animate={{ yPercent: 0 }}
                transition={{ delay: 1.95, duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
              >
                می‌سازم چیزهایی <em className="not-italic text-brass">که دیده می‌شوند</em>
              </motion.span>
            </span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="mt-8 max-w-[600px] text-[clamp(1rem,1.6vw,1.2rem)] leading-8 text-paper-dim"
          >
            من محمدحنان زارع‌ام؛ پیشه‌ام قصه گفتن با تصویر. استودیو عیار استودیوی
            شخصی خودم است — نه تیم، نه آژانس — و BozPoint را با بیش از ۱۵ هزار کاربر ساخته‌ام.
            در مسیر یادگیری هوش مصنوعی و تحلیل داده هم هستم.
          </motion.p>
        </div>

        <div className="absolute bottom-[calc(28px+env(safe-area-inset-bottom,0px))] right-[clamp(24px,5vw,80px)] z-[3] flex items-center gap-3 text-xs text-paper-dim">
          <div className="scroll-line h-8 w-px bg-gradient-to-b from-transparent to-brass" />
          اسکرول کن
        </div>
      </header>

      <main className="flex-1">
        {/* ——— مقدمه ——— */}
        <section className="px-[clamp(24px,5vw,80px)] pb-4 pt-[clamp(70px,12vw,140px)]">
          <Reveal>
            <p className="max-w-[940px] font-sans text-[clamp(1.5rem,3.6vw,2.7rem)] font-normal leading-[1.55] text-paper">
              بین <span className="text-slate">تایم‌لاین تدوین</span>،{" "}
              <span className="text-slate">لایه‌های انیمیشن</span> و{" "}
              <span className="text-slate">خط فرمان پایتون</span> زندگی می‌کنم. قصه‌ها را قاب‌به‌قاب
              می‌سازم تا دیده شوند — <span className="font-bold text-brass">نماهنگ</span>،{" "}
              <span className="font-bold text-brass">تیزر</span> و محصولات واقعی.{" "}
              <span className="font-bold text-brass">BozPoint</span> و{" "}
              <span className="font-bold text-brass">استودیو عیار</span> نتیجه‌ی همین رویکردند:
              خلاقیتی که به محصول واقعی می‌رسد.
            </p>
          </Reveal>
        </section>

        {/* ——— آمار ——— */}
        <section className="border-y border-line">
          <div className="mx-auto max-w-[1260px] px-[clamp(24px,5vw,80px)]">
            <motion.div
              variants={staggerParent}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-8% 0px" }}
              className="grid grid-cols-2 lg:grid-cols-4"
            >
              {[
                { to: 15000, suffix: "+", label: "کاربر فعال روی BozPoint" },
                { to: 10, suffix: "+", label: "نماهنگ و تدوین منتشرشده" },
                { to: 1, suffix: "", label: "استودیوی شخصی — استودیو عیار" },
                { to: 3, suffix: "", label: "مهارت در حال یادگیری: پایتون، AI، داده" },
              ].map((s) => (
                <motion.div
                  key={s.label}
                  variants={staggerChild}
                  className="flex flex-col gap-3 border-line p-7 sm:p-10 max-lg:[&:nth-child(even)]:border-l max-lg:[&:nth-child(n+3)]:border-t lg:border-l lg:[&:first-child]:border-l-0"
                >
                  <div className="font-sans text-[clamp(2.2rem,5vw,4.2rem)] font-black leading-none text-paper">
                    <CountUp to={s.to} suffix={s.suffix} />
                  </div>
                  <div className="max-w-[180px] text-sm text-paper-dim">{s.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ——— نماهنگ‌ها (بخش بولد) ——— */}
        <section id="videos" className="px-[clamp(24px,5vw,80px)] py-[clamp(90px,14vw,180px)]">
          <div className="mx-auto max-w-[1260px]">
            <div className="mb-[clamp(50px,8vw,100px)] flex flex-wrap items-end justify-between gap-8 border-b border-line pb-7">
              <div>
                <div className="mb-2 font-sans text-sm font-bold text-brass-dim">۰۱ — منتخب کارها</div>
                <h2 className="font-sans text-[clamp(2.2rem,4.6vw,3.8rem)] font-black text-paper">
                  <LineReveal>نماهنگ‌ها</LineReveal>
                </h2>
              </div>
              <p className="max-w-[300px] text-left text-sm leading-7 text-paper-dim">
                قصه‌هایی که قاب‌به‌قاب ساخته‌ام؛ تدوین، تصویر و صدا در خدمت روایت.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {videos.map((v, i) => (
                <Reveal key={v.id} delay={0.04 * (i % 2)} className={v.featured ? "sm:col-span-1" : ""}>
                  <button
                    type="button"
                    onClick={() => setPlaying(v)}
                    className="group relative block w-full overflow-hidden border border-line bg-ink-2 text-right"
                    aria-label={`پخش نماهنگ ${v.title}`}
                  >
                    <div className="relative aspect-video">
                      <Image
                        src={v.poster}
                        alt={`پوستر نماهنگ ${v.title} — ${v.tagline}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1260px) 50vw, 630px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" aria-hidden />
                      <div className="absolute inset-0 bg-brass/0 transition-colors duration-500 group-hover:bg-brass/[0.06]" aria-hidden />

                      {/* سرِ کارت */}
                      <div className="absolute top-4 right-4 z-[2] flex items-center gap-2">
                        <span className="border border-line bg-ink/70 px-3 py-1 text-[0.7rem] text-paper backdrop-blur-sm">
                          {v.category}
                        </span>
                        <span className="border border-line bg-ink/70 px-3 py-1 text-[0.7rem] text-paper-dim backdrop-blur-sm">
                          {v.year}
                        </span>
                      </div>
                      {v.featured && (
                        <span className="absolute top-4 left-4 z-[2] flex items-center gap-2 text-[0.7rem] text-brass">
                          <span className="rec-dot inline-block size-1.5 rounded-full bg-ember" aria-hidden />
                          منتخب
                        </span>
                      )}

                      {/* دکمه پخش */}
                      <span className="absolute inset-0 z-[2] flex items-center justify-center">
                        <span className="flex size-16 items-center justify-center rounded-full border border-brass/70 bg-ink/40 backdrop-blur-sm transition-all duration-500 group-hover:scale-110 group-hover:border-brass group-hover:bg-brass">
                          <Play className="size-5 -translate-x-[2px] fill-paper text-paper transition-colors group-hover:fill-ink group-hover:text-ink" />
                        </span>
                      </span>

                      {/* پایین کارت */}
                      <div className="absolute bottom-0 right-0 left-0 z-[2] flex items-end justify-between p-5">
                        <div>
                          <h3 className="font-sans text-2xl font-bold text-paper sm:text-3xl">{v.title}</h3>
                          <p className="mt-1 max-w-[75%] text-xs leading-6 text-paper-dim">{v.tagline}</p>
                        </div>
                        <div className="flex items-center gap-2 text-[0.7rem] text-paper-dim">
                          <span>{v.duration}</span>
                          <ArrowUpLeft className="size-3.5 transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                        </div>
                      </div>
                    </div>
                  </button>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-8">
              <p className="border border-line bg-gradient-to-bl from-brass/[0.04] to-transparent px-5 py-4 text-xs leading-7 text-paper-dim">
                نماهنگ‌ها روی گوگل درایو میزبانی می‌شوند و همین‌جا داخل سایت پخش می‌شوند — برای
                افزودن یا به‌روزرسانی هر نماهنگ، فقط لینک آن را در فایل{" "}
                <code className="font-mono text-brass" dir="ltr">src/data/videos.ts</code> قرار دهید.
              </p>
            </Reveal>
          </div>
        </section>

        {/* ——— استودیو عیار (اصیل) ——— */}
        <section id="ayar" className="border-t border-line px-[clamp(24px,5vw,80px)] pt-[clamp(90px,14vw,180px)]">
          <div className="mx-auto max-w-[1260px]">
            <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
              <div>
                <div className="mb-2 font-sans text-sm font-bold text-brass-dim">۰۲ — بنیان‌گذاری</div>
                <h2 className="font-sans text-[clamp(2.6rem,6.4vw,5.4rem)] font-black leading-none text-paper">
                  <LineReveal>
                    استودیو
                    <br />
                    <em className="not-italic text-brass">عیار</em>
                  </LineReveal>
                </h2>
                <Reveal delay={0.15}>
                  <p className="mt-6 max-w-[520px] leading-8 text-paper-dim">
                    «عیار» یعنی معیارِ اصالت. اینجا تیم نیستم و آژانس هم نیست؛ استودیو عیار
                    استودیوی شخصی من است — جایی که خودم قاب می‌گیرم، تدوین می‌کنم و هویت بصری
                    می‌سازم. هر کاری که از اینجا بیرون می‌آید، دست خودم است.
                  </p>
                </Reveal>

                <div className="mt-12">
                  <div className="mb-3 text-xs text-brass-dim">کاری که شخصاً انجام می‌دهم</div>
                  {[
                    ["تدوین ویدیو", "Post-production"],
                    ["طراحی بصری", "Visual Design"],
                    ["موشن گرافیک", "Motion"],
                    ["هویت بصری", "Brand Identity"],
                  ].map(([fa, en], i) => (
                    <Reveal key={fa} delay={0.05 * i} y={16}>
                      <div className="flex items-center justify-between border-t border-line py-4 text-[0.95rem] last:border-b">
                        <span className="font-medium text-paper">{fa}</span>
                        <span className="text-paper-dim" dir="ltr">{en}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal>
                <div className="relative aspect-square overflow-hidden border border-line bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,120,0.08),transparent_65%)]">
                  <SpinCanvas className="block h-full w-full" />
                  <span className="absolute bottom-4 right-5 text-[0.7rem] text-paper-dim">
                    شیء سه‌بعدی تعاملی — بکشید
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ——— BozPoint ——— */}
        <section id="bozpoint" className="px-[clamp(24px,5vw,80px)] py-[clamp(90px,14vw,180px)]">
          <div className="mx-auto max-w-[1260px]">
            <div className="mb-[clamp(50px,8vw,100px)] flex flex-wrap items-end justify-between gap-8 border-b border-line pb-7">
              <div>
                <div className="mb-2 font-sans text-sm font-bold text-brass-dim">۰۳ — محصول</div>
                <h2 className="font-sans text-[clamp(2.2rem,4.6vw,3.8rem)] font-black text-paper">
                  <LineReveal>BozPoint</LineReveal>
                </h2>
              </div>
              <p className="max-w-[300px] text-left text-sm leading-7 text-paper-dim">
                محصولی که از یک ایده‌ی شخصی به ابزاری با کاربران واقعی رسید.
              </p>
            </div>

            <div className="grid items-center gap-6 md:grid-cols-2 md:gap-10">
              <Reveal>
                <div className="border border-line bg-gradient-to-bl from-brass/[0.04] to-transparent p-[clamp(28px,4vw,48px)]">
                  <div className="mb-4 text-xs text-brass-dim">کاربران فعال</div>
                  <div className="flex items-end gap-2 font-sans text-[clamp(3rem,7vw,5.4rem)] font-black leading-none text-paper">
                    <CountUp to={15000} />
                    <span className="pb-[0.35em] text-[0.32em] font-normal text-paper-dim">+ کاربر</span>
                  </div>
                  <p className="mt-6 max-w-[420px] leading-8 text-paper-dim">
                    BozPoint را از صفر ساختم و مالکیت کامل آن را برعهده دارم؛ از طراحی تجربه کاربری
                    تا رشد جامعه‌ی کاربران.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-7">
                    {[
                      ["مالکیت", "۱۰۰٪"],
                      ["نقش", "بنیان‌گذار"],
                      ["وضعیت", "فعال"],
                    ].map(([k, v]) => (
                      <div key={k} className="text-xs text-paper-dim">
                        {k}
                        <b className="mt-1 block font-sans text-xl font-bold text-paper">{v}</b>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="border border-line bg-gradient-to-bl from-brass/[0.04] to-transparent p-[clamp(28px,4vw,48px)]">
                  <div className="mb-6 text-xs text-brass-dim">رشد کاربران — نمودار زنده</div>
                  <GrowthChart />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ——— یادگیری ——— */}
        <section id="learning" className="px-[clamp(24px,5vw,80px)] pb-[clamp(90px,14vw,180px)]">
          <div className="mx-auto max-w-[1260px]">
            <div className="mb-[clamp(50px,8vw,100px)] flex flex-wrap items-end justify-between gap-8 border-b border-line pb-7">
              <div>
                <div className="mb-2 font-sans text-sm font-bold text-brass-dim">۰۴ — در حال یادگیری</div>
                <h2 className="font-sans text-[clamp(2.2rem,4.6vw,3.8rem)] font-black text-paper">
                  <LineReveal>هوش مصنوعی و داده</LineReveal>
                </h2>
              </div>
              <p className="max-w-[300px] text-left text-sm leading-7 text-paper-dim">
                مسیر یادگیری که در کنار کار خلاقانه، پایه‌ی فنی می‌سازد.
              </p>
            </div>

            <div className="grid gap-10 lg:grid-cols-2">
              <div className="flex flex-col gap-8">
                {[
                  ["Python", "در حال پیشرفت", 62],
                  ["Data Analysis", "سطح پایه تا میانی", 45],
                  ["هوش مصنوعی کاربردی", "در حال شروع", 30],
                ].map(([name, note, w], i) => (
                  <Reveal key={name as string} delay={0.08 * i} y={20}>
                    <div className="mb-2.5 flex justify-between text-sm">
                      <span className="font-medium text-paper">{name}</span>
                      <span className="font-sans font-bold text-brass-dim">{note}</span>
                    </div>
                    <ProgressBar width={w as number} />
                  </Reveal>
                ))}
                <Reveal delay={0.2}>
                  <p className="max-w-[460px] leading-8 text-paper-dim">
                    هدف، اتصال این دانش فنی به تصمیم‌های محصول در BozPoint و پروژه‌های استودیو
                    عیار است — نه یادگیری جدا از عمل.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.1}>
                <div className="flex min-h-[340px] flex-col justify-end border border-line p-8">
                  <ActivityChart />
                  <div className="mt-5 text-xs leading-6 text-paper-dim">
                    نمونه تحلیل داده — رفتار کاربران BozPoint بر اساس ساعات فعالیت
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ——— مهارت‌ها ——— */}
        <section id="skills" className="pb-[clamp(90px,14vw,180px)]">
          <div className="px-[clamp(24px,5vw,80px)]">
            <div className="mx-auto mb-[clamp(50px,8vw,100px)] max-w-[1260px] border-b border-line pb-7">
              <div className="mb-2 font-sans text-sm font-bold text-brass-dim">۰۵ — ابزار کار</div>
              <h2 className="font-sans text-[clamp(2.2rem,4.6vw,3.8rem)] font-black text-paper">
                <LineReveal>مهارت‌ها</LineReveal>
              </h2>
            </div>
          </div>

          <div className="overflow-hidden border-y border-line py-9">
            <div className="marquee-track" dir="ltr">
              {["تدوین", "طراحی بصری", "انیمیشن", "Python", "مدیریت محصول", "Data Analysis", "هوش مصنوعی", "موشن گرافیک"].map(
                (s, i) => (
                  <span key={s} dir="rtl" className="inline-flex items-center gap-10 px-10">
                    <span
                      className={`font-sans text-[clamp(2rem,5vw,3.6rem)] font-black ${i % 2 === 0 ? "text-paper" : "text-slate"}`}
                    >
                      {s}
                    </span>
                    <i className="size-1.5 rounded-full bg-brass" aria-hidden />
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="px-[clamp(24px,5vw,80px)]">
            <div className="mx-auto mt-16 grid max-w-[1260px] gap-10 md:grid-cols-3">
              {[
                {
                  h: "خلاقیت",
                  items: ["تدوین ویدیو (Premiere Pro)", "انیمیشن و موشن گرافیک", "طراحی بصری و هویت برند", "روایت‌گری تصویری"],
                },
                {
                  h: "محصول",
                  items: ["مدیریت محصول BozPoint", "بنیان‌گذاری استودیو عیار", "طراحی تجربه کاربری", "رشد و نگه‌داشت کاربر"],
                },
                {
                  h: "فنی",
                  items: ["Python — در حال یادگیری", "Data Analysis — در حال یادگیری", "مبانی هوش مصنوعی", "ابزارهای وب و اتوماسیون"],
                },
              ].map((col, ci) => (
                <Reveal key={col.h} delay={0.06 * ci}>
                  <h4 className="mb-4 font-sans text-xl font-bold text-paper">{col.h}</h4>
                  <ul className="list-none">
                    {col.items.map((it) => (
                      <li key={it} className="border-t border-line py-2.5 text-sm text-paper-dim last:border-b">
                        {it}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ——— درباره من ——— */}
        <section id="about" className="px-[clamp(24px,5vw,80px)] pb-[clamp(90px,14vw,180px)]">
          <div className="mx-auto max-w-[1260px]">
            <div className="mb-[clamp(50px,8vw,100px)] border-b border-line pb-7">
              <div className="mb-2 font-sans text-sm font-bold text-brass-dim">۰۶ — درباره من</div>
              <h2 className="font-sans text-[clamp(2.2rem,4.6vw,3.8rem)] font-black text-paper">
                <LineReveal>مسیر</LineReveal>
              </h2>
            </div>

            <div className="grid items-start gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
              <div>
                <Reveal>
                  <div className="relative aspect-[4/5] overflow-hidden border border-line bg-gradient-to-bl from-[#18171c] to-ink">
                    <Image
                      src="/images/portrait-editor.png"
                      alt="محمدحنان زارع در اتاق تدوین، در حال کار روی تایم‌لاین نماهنگ"
                      fill
                      sizes="(max-width: 1024px) 100vw, 500px"
                      className="object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden />
                    <span className="absolute bottom-4 right-4 flex items-center gap-2 text-[0.7rem] text-paper-dim">
                      <span className="rec-dot inline-block size-1.5 rounded-full bg-ember" aria-hidden />
                      اتاق تدوین — استودیو عیار
                    </span>
                  </div>
                </Reveal>
                <div className="mt-10">
                  {[
                    ["اکنون", "تدوینگر و کارگردان نماهنگ — استودیوی شخصی عیار"],
                    ["مستمر", "بنیان‌گذار و مالک استودیو عیار — استودیوی شخصی"],
                    ["مستمر", "مالک و توسعه‌دهنده BozPoint، +۱۵,۰۰۰ کاربر"],
                    ["در حال", "یادگیری Python، هوش مصنوعی و تحلیل داده"],
                  ].map(([t, d], i) => (
                    <Reveal key={d} delay={0.05 * i} y={14}>
                      <div className="grid grid-cols-[70px_1fr] gap-5 border-t border-line py-4 text-sm last:border-b">
                        <span className="font-sans font-bold text-brass-dim">{t}</span>
                        <span className="text-paper-dim">{d}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <Reveal delay={0.1}>
                <div>
                  <h3 className="mb-5 font-sans text-[clamp(1.8rem,3.4vw,2.6rem)] font-bold text-paper">
                    هنرمندی که مهندسی هم می‌فهمد
                  </h3>
                  <p className="mb-4 max-w-[520px] leading-8 text-paper-dim">
                    من محمدحنان زارع هستم؛ در تدوین، کارگردانی نماهنگ و ساخت محصول فعالیت می‌کنم.
                    ساعت‌های زیادی را صرف تدوین، طراحی و ساختن محصولاتی می‌کنم که کاربر واقعی
                    دارند.
                  </p>
                  <p className="mb-4 max-w-[520px] leading-8 text-paper-dim">
                    استودیو عیار را برای خودم ساختم — فضایی شخصی برای خلاقیت بصری؛ جایی که
                    کارهایم را همان‌طور که توی ذهنم هستند، بیرون می‌آورم. BozPoint را ساختم تا
                    ببینم یک ایده تا کجا می‌تواند کاربر واقعی جذب کند — امروز بیش از ۱۵ هزار نفر
                    از آن استفاده می‌کنند.
                  </p>
                  <p className="mb-4 max-w-[520px] leading-8 text-paper-dim">
                    حالا دارم پایتون، هوش مصنوعی و تحلیل داده یاد می‌گیرم؛ نه برای اینکه رزومه‌ام
                    بزرگ‌تر شود، بلکه چون می‌خواهم محصولاتی که می‌سازم را با داده و منطق بهتر
                    بفهمم.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-2.5">
                    {["Creative Technologist", "تدوینگر", "کارگردان نماهنگ", "طراح", "بنیان‌گذار محصول", "در حال یادگیری AI"].map(
                      (t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line px-4 py-2 text-xs text-paper-dim transition-colors hover:border-brass hover:text-brass"
                        >
                          {t}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ——— تماس ——— */}
        <section id="contact" className="px-[clamp(24px,5vw,80px)] pb-[clamp(90px,12vw,160px)]">
          <div className="mx-auto max-w-[1260px] text-center">
            <div className="flex justify-center font-sans text-sm font-bold text-brass-dim">۰۷ — همکاری</div>
            <h2 className="mb-10 mt-2 font-sans text-[clamp(2.6rem,8vw,7rem)] font-black leading-[0.96] text-paper">
              <LineReveal>
                بیایید <em className="not-italic text-brass">چیزی</em> بسازیم.
              </LineReveal>
            </h2>
            <Reveal delay={0.1}>
              <Magnetic>
                <a
                  href="mailto:hello@mohammadhananzare.com"
                  className="inline-flex items-center gap-3 rounded-full border border-brass px-11 py-5 text-paper transition-colors duration-500 hover:bg-brass hover:text-ink"
                >
                  شروع گفتگو
                  <ArrowUpLeft className="size-4" />
                </a>
              </Magnetic>
            </Reveal>
            <div className="mt-10 mb-14 flex flex-wrap justify-center gap-8 text-sm text-paper-dim">
              {["ایمیل", "اینستاگرام", "بیهنس", "لینکدین"].map((l) => (
                <a key={l} href="#" className="nav-link hover:text-paper">
                  {l}
                </a>
              ))}
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      {/* ——— فوتر (چسبان به پایین) ——— */}
      <footer className="mt-auto border-t border-line px-[clamp(24px,5vw,80px)] py-6 pb-[calc(24px+env(safe-area-inset-bottom,0px))]">
        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-between gap-3 text-xs text-paper-dim">
          <span>© ۱۴۰۴ محمدحنان زارع</span>
          <span className="flex items-center gap-2">
            <span className="size-1 rounded-full bg-brass" aria-hidden />
            استودیو عیار × BozPoint
          </span>
        </div>
      </footer>

      <VideoPlayer video={playing} open={!!playing} onOpenChange={(v) => !v && setPlaying(null)} />
    </div>
  );
}

/* ——— نمودار رشد BozPoint ——— */
function GrowthChart() {
  const data = [1.2, 2.4, 3.6, 5.1, 7.4, 9.6, 12.2, 15.0];
  const W = 320;
  const H = 170;
  const max = 16;
  const pts = data.map((d, i) => [12 + (i * (W - 24)) / (data.length - 1), H - 14 - (d / max) * (H - 34)]);
  const line = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p[0]},${p[1]}`).join(" ");
  const area = `${line} L${pts[pts.length - 1][0]},${H - 14} L${pts[0][0]},${H - 14} Z`;

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="نمودار رشد کاربران BozPoint">
        <defs>
          <linearGradient id="gz" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d4af78" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#d4af78" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="12" x2={W - 12} y1={14 + g * (H - 42)} y2={14 + g * (H - 42)} stroke="rgba(242,240,235,0.07)" strokeWidth="1" />
        ))}
        <motion.path
          d={area}
          fill="url(#gz)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#d4af78"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: [0.16, 0.84, 0.32, 1] }}
        />
        {pts.map((p, i) => (
          <motion.circle
            key={i}
            cx={p[0]}
            cy={p[1]}
            r="2.5"
            fill="#08080a"
            stroke="#d4af78"
            strokeWidth="1.5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.14 }}
          />
        ))}
        <motion.g
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.4 }}
        >
          <text x={pts[pts.length - 1][0] - 8} y={pts[pts.length - 1][1] - 10} textAnchor="end" fill="#f0c98a" fontSize="11" fontWeight="700">
            ۱۵k
          </text>
        </motion.g>
      </svg>
      <div className="mt-4 flex justify-between text-[0.7rem] text-paper-dim" dir="ltr">
        <span>Q1</span>
        <span>Q2</span>
        <span>Q3</span>
        <span>Q4</span>
      </div>
    </div>
  );
}

/* ——— خط پیشرفت یادگیری ——— */
function ProgressBar({ width }: { width: number }) {
  return (
    <div className="relative h-[2px] bg-line">
      <motion.div
        className="absolute right-0 top-0 h-full bg-brass"
        initial={{ width: 0 }}
        whileInView={{ width: `${width}%` }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 1.4, ease: [0.16, 0.84, 0.32, 1] }}
      >
        <span className="absolute left-[-3px] top-1/2 size-[7px] -translate-y-1/2 rounded-full bg-brass" aria-hidden />
      </motion.div>
    </div>
  );
}

/* ——— نمودار ساعات فعالیت ——— */
function ActivityChart() {
  const hours = [8, 5, 3, 2, 3, 6, 12, 22, 30, 38, 44, 50, 54, 58, 62, 60, 55, 58, 64, 68, 72, 78, 84, 90];
  return (
    <div className="flex h-[220px] items-end gap-[3px]" dir="ltr" role="img" aria-label="نمودار ساعات فعالیت کاربران">
      {hours.map((h, i) => (
        <motion.div
          key={i}
          className="relative flex-1 bg-brass"
          style={{ opacity: 0.25 + (h / 100) * 0.75, transformOrigin: "bottom" }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: h / 100 }}
          viewport={{ once: true, margin: "-8% 0px" }}
          transition={{ duration: 0.7, delay: i * 0.03, ease: [0.16, 0.84, 0.32, 1] }}
        >
          <span className="absolute inset-x-0 top-0 h-px bg-brass-2" aria-hidden />
        </motion.div>
      ))}
    </div>
  );
}
