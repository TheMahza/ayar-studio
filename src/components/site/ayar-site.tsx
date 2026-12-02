"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Palette,
  Film,
  PenTool,
  Smartphone,
  Layers,
  Users,
  CalendarCheck,
  Zap,
  Gem,
  MessageCircleMore,
  Clock,
  Headset,
  Play,
  ArrowLeft,
  ArrowUp,
  Sparkles,
  Camera,
  BarChart3,
  Bot,
  Code2,
  Send,
  Check,
  Quote,
} from "lucide-react";

import { AyarIntro } from "@/components/site/ayar-intro";
import { HeroBackdrop } from "@/components/site/hero-backdrop";
import { Typewriter } from "@/components/site/typewriter";
import { CountUp } from "@/components/site/count-up";
import { Reveal, SectionHead } from "@/components/site/reveal";
import { BeforeAfter } from "@/components/site/before-after";
import { ContactForm } from "@/components/site/contact-form";
import { VideoPlayer } from "@/components/site/video-player";
import { videos, type MusicVideo } from "@/data/videos";
import { useActiveSection, useSpotlight, useTilt } from "@/components/site/hooks";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const NAV = [
  { id: "hero", label: "خانه" },
  { id: "videos", label: "نماهنگ‌ها" },
  { id: "services", label: "خدمات" },
  { id: "about", label: "درباره من" },
  { id: "faq", label: "پرسش‌ها" },
  { id: "contact", label: "تماس" },
];

const NAV_IDS = NAV.map((n) => n.id);

const MARQUEE = [
  "تدوین نماهنگ",
  "کارگردانی",
  "موشن گرافیک",
  "هویت بصری",
  "پوستر",
  "ریل و تیزر",
  "عکاسی",
  "BozPoint",
];

export function AyarSite() {
  const [playing, setPlaying] = useState<MusicVideo | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<"all" | "نماهنگ" | "تیزر">("all");

  const active = useActiveSection(NAV_IDS);
  const spot = useSpotlight();
  const tilt = useTilt(5);

  const shown = videos.filter((v) => filter === "all" || v.category === filter);

  return (
    <div className="flex min-h-screen flex-col bg-bg text-tx">
      <AyarIntro />

      {/* نوار پیشرفت اسکرول */}
      <ScrollProgress />

      {/* ═══ هدر ═══ */}
      <header className="sticky top-0 z-[1000] border-b border-line bg-[rgba(3,3,6,.72)] pt-[env(safe-area-inset-top,0px)] backdrop-blur-[22px] backdrop-saturate-150">
        <div className="mx-auto flex min-h-16 max-w-[1300px] items-center justify-between px-5">
          <a href="#hero" className="flex items-center gap-2.5" aria-label="عیار — خانه">
            <span className="ayar-logo-text text-glow font-sans text-2xl font-black">عیار</span>
            <span className="hidden text-[0.7rem] text-dim sm:inline">خلق تصویر ماندگار</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="ناوبری اصلی">
            {NAV.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                className={`relative py-1.5 text-[0.91rem] transition-colors ${
                  active === n.id ? "text-gold" : "text-muted2 hover:text-gold"
                }`}
                aria-current={active === n.id ? "true" : undefined}
              >
                {n.label}
                <span
                  className={`absolute bottom-0 right-0 h-0.5 rounded-full bg-gradient-to-l from-gold to-transparent transition-all duration-500 ${
                    active === n.id ? "w-full" : "w-0"
                  }`}
                  aria-hidden
                />
              </a>
            ))}
          </nav>
          <button
            type="button"
            aria-label="منو"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-11 flex-col items-center justify-center gap-1.5 border border-line text-gold md:hidden"
          >
            <span
              className={`block h-px w-5 bg-gold transition-transform ${menuOpen ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-5 bg-gold transition-transform ${menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* منوی موبایل */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[1500] flex flex-col items-center justify-center gap-7 bg-[rgba(4,4,10,.97)] backdrop-blur-2xl md:hidden"
        >
          {NAV.map((n, i) => (
            <motion.a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setMenuOpen(false)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * i, duration: 0.4 }}
              className="font-sans text-3xl font-bold text-muted2 transition-colors hover:text-gold"
            >
              <span className="ml-3 font-sans text-xs text-gold/50">
                {(i + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}
              </span>
              {n.label}
            </motion.a>
          ))}
        </motion.div>
      )}

      {/* ═══ هیرو سینمایی ═══ */}
      <section
        id="hero"
        className="letterbox relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-bg"
      >
        <HeroBackdrop />

        {/* اورورا — conic gradient چرخان */}
        <div className="aurora opacity-70" aria-hidden />

        <div className="relative z-2 mx-auto max-w-[880px] px-6 py-24 text-center">
          {/* برچسب استودیو */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8 inline-flex items-center gap-2 overflow-hidden rounded-full border border-[rgba(255,215,0,.22)] bg-[rgba(255,215,0,.06)] px-5 py-2 text-[0.78rem] tracking-[0.06em] text-[rgba(255,215,0,.85)]"
          >
            <span className="bdot-pulse size-1.5 rounded-full bg-gold" aria-hidden />
            استودیو شخصی تدوین و کارگردانی — از ۱۴۰۱
            <span
              className="pointer-events-none absolute top-0 -left-[100%] h-full w-1/2 bg-gradient-to-r from-transparent via-[rgba(255,215,0,.15)] to-transparent"
              style={{ animation: "bscan 3s linear infinite" }}
            />
          </motion.div>

          {/* لوگو با حلقه‌های چرخان */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto mb-9 hidden w-fit md:block"
          >
            <span
              className="pointer-events-none absolute -inset-[22px] rounded-full border border-[rgba(255,215,0,.18)]"
              style={{ animation: "gr1 9s linear infinite" }}
            >
              <span className="absolute top-[-3px] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold shadow-[0_0_10px_rgba(255,215,0,.9)]" />
            </span>
            <span
              className="pointer-events-none absolute -inset-[38px] rounded-full border border-[rgba(255,215,0,.07)]"
              style={{ animation: "gr1 15s linear infinite reverse" }}
            />
            <span className="ayar-logo-text text-glow font-sans text-[3.4rem] leading-none font-black">
              عیار
            </span>
          </motion.div>

          {/* تیتر با تایپ‌رایتر */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-sans text-[clamp(2rem,5.5vw,3.9rem)] leading-[1.3] font-bold text-[#efefef]"
          >
            <span className="block">من محمدحنان زارع هستم و</span>
            <Typewriter />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.55, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[620px] text-[clamp(.9rem,2vw,1.12rem)] leading-[2] text-[rgba(200,200,215,.78)]"
          >
            اینجا تصویر مثل طلا عیار می‌شود؛ قاب‌به‌قاب و فریم‌به‌فریم. از تدوین نماهنگ تا طراحی
            هویت بصری و ساختن BozPoint با بیش از ۱۵ هزار کاربر — همه‌چیز از دستِ یک نفر، بدون
            واسطه.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap justify-center gap-4 max-[420px]:flex-col max-[420px]:items-center"
          >
            <a
              href="#videos"
              className="ctap-pulse relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-[#ffd700] to-[#ffaa00] px-8 py-3 font-bold text-black shadow-[0_0_0_1px_rgba(255,215,0,.4),0_6px_32px_rgba(255,165,0,.32)] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03]"
            >
              <span className="ctashine" aria-hidden />
              <Sparkles className="size-4" />
              تماشای نماهنگ‌ها
              <ArrowLeft className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border-[1.5px] border-[rgba(255,215,0,.28)] bg-[rgba(255,255,255,.04)] px-8 py-3 font-bold text-[rgba(235,235,235,.9)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(255,215,0,.6)] hover:bg-[rgba(255,215,0,.09)] hover:text-gold"
            >
              قصه‌ات را بگو
            </a>
          </motion.div>

          {/* خط اعتماد */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[0.78rem] text-[rgba(200,200,215,.55)]"
          >
            {["پاسخ زیر ۸ ساعت", "گفت‌وگوی اول رایگان", "قیمتِ شفاف و قطعی"].map((t) => (
              <span key={t} className="inline-flex items-center gap-1.5">
                <Check className="size-3.5 text-gold/80" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>

        {/* فلش اسکرول */}
        <motion.div
          className="fixed bottom-[calc(1.7rem+env(safe-area-inset-bottom,0px))] left-1/2 z-40 hidden -translate-x-1/2 md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.2, duration: 0.7 }}
          style={{ animation: "hnextPulse 2.2s ease-in-out 3.9s infinite" }}
          aria-hidden
        >
          <svg viewBox="0 0 24 24" fill="none" className="size-9 drop-shadow-[0_0_7px_rgba(255,215,0,.55)]">
            <path
              d="M4 8c4 5 6 8 8 8s4-3 8-8"
              stroke="#ffd700"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </section>

      {/* ═══ مارکی توانمندی‌ها ═══ */}
      <div
        className="marquee-mask relative overflow-hidden border-y border-line bg-[rgba(255,215,0,.02)] py-4"
        aria-label="توانمندی‌های استودیو"
      >
        <div className="marquee-track">
          <div className="flex">
            {MARQUEE.map((t) => (
              <span key={t} className="flex items-center gap-5 px-6">
                <span className="font-sans text-[0.92rem] font-bold whitespace-nowrap text-[rgba(230,230,240,.55)]">
                  {t}
                </span>
                <span className="text-[0.6rem] text-gold/60" aria-hidden>
                  ✦
                </span>
              </span>
            ))}
          </div>
          <div className="flex" aria-hidden="true">
            {MARQUEE.map((t) => (
              <span key={t} className="flex items-center gap-5 px-6">
                <span className="font-sans text-[0.92rem] font-bold whitespace-nowrap text-[rgba(230,230,240,.55)]">
                  {t}
                </span>
                <span className="text-[0.6rem] text-gold/60">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <main className="mx-auto w-[90%] max-w-[1300px] px-[15px] pt-16 pb-4">
        {/* ═══ ۱: خدمات ═══ */}
        <section id="services" className="mt-14 scroll-mt-24">
          <Reveal>
            <SectionHead
              label="خدمات"
              title="از ایده تا قابِ نهایی"
              desc="هر خدمت یک قول است؛ نه فقط خوش‌قاب، بلکه مؤثر — خروجی‌ای که به هدفِ کارت می‌رسد."
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 max-[720px]:gap-3 lg:grid-cols-4">
            {[
              {
                icon: Film,
                t: "تدوین نماهنگ",
                d: "ریتم، برش، رنگ. تدوینی که تماشاگر را تا فریمِ آخر روی صندلی نگه می‌دارد و قصه را روایت می‌کند.",
              },
              {
                icon: Palette,
                t: "طراحی بصری و پوستر",
                d: "هویتی که در بین هزار پوستر، یک قاب برای خودش می‌گیرد؛ از رنگ تا فونت، همه در خدمت پیام.",
              },
              {
                icon: Camera,
                t: "عکاسی و فیلم‌برداری",
                d: "قاب‌بندی با چشمِ کارگردان؛ نور و زاویه در خدمت قصه، نه صرفاً ثبتِ تصویر.",
              },
              {
                icon: Smartphone,
                t: "تولید محتوا و ریل",
                d: "محتوایی برای شبکه‌های اجتماعی که اسکرول را نگه می‌دارد؛ چون سه ثانیه‌ی اول، همه‌چیز است.",
              },
            ].map((s, i) => (
              <Reveal key={s.t} delay={0.07 * i}>
                <div
                  {...spot}
                  className="spot group relative h-full overflow-hidden rounded-[20px] border border-line bg-[rgba(255,255,255,.025)] p-6 transition-[border-color,translate] duration-400 hover:translate-y-[-6px] hover:border-lineh max-[400px]:p-4"
                >
                  <span className="num-grad pointer-events-none absolute top-3.5 left-4 font-sans text-[2.6rem] leading-none font-black select-none">
                    {(i + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2, useGrouping: false })}
                  </span>
                  <div className="relative z-1 mb-4 flex size-12 items-center justify-center rounded-[14px] border border-[rgba(255,215,0,.24)] bg-gradient-to-br from-[rgba(255,215,0,.16)] to-[rgba(255,140,0,.06)]">
                    <s.icon className="size-5 text-gold" />
                  </div>
                  <h3 className="relative z-1 font-sans text-base font-bold text-white">{s.t}</h3>
                  <p className="relative z-1 mt-2 text-[.87rem] leading-[1.85] text-muted2">{s.d}</p>
                  <span className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-[rgba(255,215,0,.05)] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ ۲: نماهنگ‌ها ═══ */}
        <section id="videos" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionHead
              label="نمونه‌کارها"
              title="هر نماهنگ، یک قصه است"
              desc="روی هر پوستر بزن تا داخل همین صفحه پخش شود؛ قاب‌ها خودشان از من حرف می‌زنند."
            />
          </Reveal>

          {/* فیلتر دسته */}
          <Reveal delay={0.1}>
            <div className="mb-8 mt-6 flex flex-wrap justify-center gap-2.5">
              {(
                [
                  ["all", "همه"],
                  ["نماهنگ", "نماهنگ"],
                  ["تیزر", "تیزر"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  aria-pressed={filter === k}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-2 text-sm transition-all duration-300 ${
                    filter === k
                      ? "border-gold bg-gold font-bold text-black shadow-[0_8px_22px_rgba(255,215,0,.18)]"
                      : "border-line bg-[rgba(16,16,26,.8)] text-gold hover:border-lineh hover:shadow-[0_8px_22px_rgba(255,215,0,.1)]"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </Reveal>

          {/* گرید کارت‌ها */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((v, i) => (
              <Reveal key={v.id} delay={0.06 * (i % 3)}>
                <button
                  type="button"
                  onClick={() => setPlaying(v)}
                  {...tilt}
                  {...spot}
                  className="spot tilt group relative block w-full overflow-hidden rounded-[20px] border border-line bg-gradient-to-b from-[rgba(255,255,255,.025)] to-[rgba(255,255,255,.01)] text-right transition-[border-color,box-shadow] duration-300 hover:border-lineh hover:shadow-[0_14px_40px_rgba(0,0,0,.45)]"
                  aria-label={`پخش ${v.title}`}
                >
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={v.poster}
                      alt={`پوستر ${v.title} — ${v.tagline}`}
                      fill
                      priority={i === 0}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden
                    />
                    {v.driveUrl && (
                      <span className="absolute top-3 right-3 z-2 inline-flex items-center gap-1.5 rounded-full border border-[rgba(255,215,0,.25)] bg-black/60 px-3 py-1 text-[0.65rem] text-gold backdrop-blur-sm">
                        <span className="bdot-pulse size-1.5 rounded-full bg-gold" aria-hidden />
                        قابل پخش
                      </span>
                    )}
                    {v.category === "تیزر" && (
                      <span className="absolute top-3 left-3 z-2 rounded-full border border-[rgba(255,255,255,.14)] bg-black/60 px-3 py-1 text-[0.65rem] text-[rgba(235,235,240,.75)] backdrop-blur-sm">
                        تیزر
                      </span>
                    )}
                    {/* دکمه پخش وسط */}
                    <span className="absolute inset-0 z-2 flex items-center justify-center">
                      <span className="flex size-14 items-center justify-center rounded-full border border-[rgba(255,215,0,.7)] bg-black/40 backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-transparent group-hover:bg-gradient-to-br group-hover:from-[#ffd700] group-hover:to-[#ff9a00]">
                        <Play className="size-5 -translate-x-[2px] fill-white text-white transition-colors group-hover:fill-black group-hover:text-black" />
                      </span>
                    </span>
                  </div>
                  <div className="flex items-center justify-between bg-black/55 px-4 py-3 backdrop-blur-sm">
                    <span className="font-sans text-[0.92rem] font-bold text-white">{v.title}</span>
                    <span className="text-[0.68rem] text-muted2">{v.year}</span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ ۳: قبل و بعد ═══ */}
        <section className="mt-16">
          <Reveal>
            <SectionHead
              label="رنگ و ریتم"
              title="یک قاب، دو سرنوشت"
              desc="دستگیره را بکش و ببین نور و رنگ چطور جانِ دوباره به قاب می‌دهند — این همان کاری است که با ویدیوهایت می‌کنم."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <BeforeAfter before="/images/poster-shabgard.png" after="/images/poster-shabgard.png" />
          </Reveal>
        </section>

        {/* ═══ ۴: فرآیند کار ═══ */}
        <section className="mt-16">
          <Reveal>
            <SectionHead
              label="فرآیند"
              title="از گفت‌وگو تا تحویل، چهار قدم"
              desc="مسیر هر پروژه شفاف است؛ می‌دانی در هر قدم کجای کار هستی."
            />
          </Reveal>
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {[
              {
                t: "شنیدن",
                d: "قصه‌ات را کامل می‌شنوم؛ هدف، مخاطب و حال‌وهوای کار را می‌فهمم.",
              },
              {
                t: "پیشنهاد",
                d: "ایده، زمان‌بندی و قیمتِ شفاف — بدون معما، بدون هزینه‌ی پنهان.",
              },
              {
                t: "ساختن",
                d: "قاب‌به‌قاب با وسواسِ تدوینگر؛ در هر نسخه، در جریان کار هستی.",
              },
              {
                t: "تحویل",
                d: "خروجی آماده‌ی پخش در همه‌ی پلتفرم‌ها — و بعد از تحویل هم پشتیبانت هستم.",
              },
            ].map((p, i) => (
              <Reveal key={p.t} delay={0.07 * i}>
                <div
                  {...spot}
                  className="spot relative h-full rounded-[14px] border border-line bg-[rgba(255,255,255,.025)] p-5 transition-[border-color] duration-300 hover:border-lineh"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span className="conic-frame flex size-10 shrink-0 items-center justify-center rounded-full bg-[#08080e] font-sans text-base font-bold text-gold">
                      {(i + 1).toLocaleString("fa-IR")}
                    </span>
                    {i < 3 && (
                      <span className="hidden h-px flex-1 bg-gradient-to-l from-[rgba(255,215,0,.25)] to-transparent lg:block" aria-hidden />
                    )}
                  </div>
                  <h3 className="font-sans text-base font-bold text-white">{p.t}</h3>
                  <p className="mt-2 text-[.87rem] leading-[1.85] text-muted2">{p.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ ۵: آمار ═══ */}
        <section className="mt-16">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { icon: Users, count: 15000, suffix: "+", lbl: "کاربرِ محصولی که از صفر ساختم" },
              { icon: Layers, count: 10, suffix: "+", lbl: "نماهنگ و تدوینِ منتشرشده" },
              { icon: CalendarCheck, count: 3, suffix: "+", lbl: "سال ساختنِ بی‌وقفه" },
              { icon: Zap, count: 8, prefix: "زیر ", suffix: "ساعت", lbl: "سقفِ زمان پاسخ به پیام‌ها" },
            ].map((s, i) => (
              <Reveal key={s.lbl} delay={0.07 * i}>
                <div
                  {...spot}
                  className="spot group relative h-full overflow-hidden rounded-[20px] border border-line bg-[rgba(255,255,255,.025)] px-4 py-7 text-center transition-[border-color,translate] duration-300 hover:translate-y-[-6px] hover:border-lineh hover:shadow-[0_16px_40px_rgba(0,0,0,.35)] max-[400px]:px-3"
                >
                  <div className="mx-auto mb-3 flex size-10 items-center justify-center rounded-xl border border-[rgba(255,215,0,.18)] bg-[rgba(255,215,0,.08)]">
                    <s.icon className="size-5 text-gold opacity-75" />
                  </div>
                  <div className="bg-gradient-to-br from-white to-[#ffe9a8] bg-clip-text font-sans text-[2.2rem] leading-[1.1] font-black text-transparent max-[720px]:text-[1.8rem]">
                    <CountUp to={s.count} suffix={s.suffix} prefix={s.prefix} />
                  </div>
                  <div className="mt-2 text-[.85rem] leading-6 text-muted2">{s.lbl}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ ۶: چرا من ═══ */}
        <section className="mt-16">
          <Reveal>
            <SectionHead
              label="چرا عیار؟"
              title="تفاوت از همان فریمِ اول پیدا است"
              desc="من با پروژه‌ها مثل جواهرساز با طلا رفتار می‌کنم: سنجیدن، پرداخت، عیارسنجی."
            />
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 max-[400px]:grid-cols-1">
            {[
              {
                icon: Gem,
                t: "وسواسِ عیار",
                d: "طلا را با عیارش می‌سنجند؛ من هر فریم را با همان وسواس. تا قاب راضی‌کننده نشود، جایی ندارد.",
              },
              {
                icon: MessageCircleMore,
                t: "گفت‌وگوی شفاف",
                d: "در همه‌ی مراحل در جریان کار هستی؛ نسخه‌های میانی، پرسش‌ها و تصمیم‌ها — همه رو و پیداست.",
              },
              {
                icon: Clock,
                t: "قراری که پای آن می‌مانم",
                d: "زمان‌بندی از روزِ اول مشخص است و به آن پایبند می‌مانم؛ تعهد، بخشی از کیفیت است.",
              },
              {
                icon: Headset,
                t: "بعد از تحویل هم",
                d: "کار من با تحویل فایل تمام نمی‌شود؛ اصلاح‌های بعدی و راهنمایی انتشار هم با من.",
              },
            ].map((w, i) => (
              <Reveal key={w.t} delay={0.07 * i}>
                <div
                  {...spot}
                  className="spot relative h-full overflow-hidden rounded-[18px] border border-line bg-[rgba(255,255,255,.025)] p-6 transition-[border-color,translate] duration-300 hover:translate-y-[-6px] hover:border-lineh max-[720px]:p-4"
                >
                  <div className="mb-4 flex size-11 items-center justify-center rounded-xl border border-[rgba(255,215,0,.22)] bg-gradient-to-br from-[rgba(255,215,0,.16)] to-[rgba(255,140,0,.05)]">
                    <w.icon className="size-5 text-gold" />
                  </div>
                  <h3 className="font-sans text-base font-bold text-white">{w.t}</h3>
                  <p className="mt-2 text-[.87rem] leading-[1.85] text-muted2">{w.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ═══ ۷: درباره من ═══ */}
        <section id="about" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionHead label="درباره من" title="هنرمندی که مهندسی هم می‌فهمد" />
          </Reveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line">
                <Image
                  src="/images/portrait-editor.png"
                  alt="محمدحنان زارع در اتاق تدوین استودیو عیار"
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
                <div className="absolute right-4 bottom-4 flex items-center gap-2 text-[0.7rem] text-muted2">
                  <span className="bdot-pulse size-1.5 rounded-full bg-gold" aria-hidden />
                  اتاق تدوین — استودیو عیار
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal delay={0.1}>
                <p className="max-w-[560px] leading-[1.9] text-muted2">
                  من محمدحنان زارع هستم؛ تدوینگر و کارگردان نماهنگ. استودیو عیار استودیوی شخصی من
                  است — نه تیم، نه آژانس. هر کاری که از اینجا بیرون می‌رود، از ایده تا آخرین تنظیم
                  رنگ، دستِ خودم است.
                </p>
                <p className="mt-3 max-w-[560px] leading-[1.9] text-muted2">
                  در این مسیر BozPoint را از صفر ساختم و امروز بیش از ۱۵ هزار نفر از آن استفاده
                  می‌کنند. حالا کنار تصویر، پایتون، هوش مصنوعی و تحلیل داده یاد می‌گیرم تا آثارم را
                  با داده بفهمم و بهتر بسازم.
                </p>

                {/* نقل‌قول */}
                <blockquote className="gold-hairline relative mt-6 max-w-[560px] rounded-[18px] px-6 py-5">
                  <Quote className="absolute top-4 right-5 size-7 text-gold/30" aria-hidden />
                  <p className="font-sans text-[0.98rem] leading-8 font-bold text-[rgba(240,240,245,.9)]">
                    تا قاب راضی‌کننده نشود، جایی ندارد — هر فریم باید به عیارِ طلا برسد.
                  </p>
                </blockquote>
              </Reveal>

              {/* تایم‌لاین */}
              <div className="relative mt-8 pr-8">
                <span
                  className="absolute top-0 bottom-0 right-0 w-0.5 bg-gradient-to-b from-transparent via-[rgba(255,215,0,.25)] to-transparent"
                  aria-hidden
                />
                {[
                  ["اکنون", "تدوین و کارگردانی نماهنگ در استودیوی شخصی عیار"],
                  ["مداوم", "بنیان‌گذار استودیو عیار — هویت بصری و تولید تصویر"],
                  ["مداوم", "ساخت و توسعه‌ی BozPoint — بیش از ۱۵ هزار کاربر"],
                  ["در حال یادگیری", "پایتون، هوش مصنوعی و تحلیل داده"],
                ].map(([y, d]) => (
                  <Reveal key={d} y={14}>
                    <div className="relative mb-6">
                      <span
                        className="absolute top-1 -right-[2.28rem] size-3.5 rounded-full border-2 border-gold bg-bg shadow-[0_0_10px_rgba(255,215,0,.35)]"
                        aria-hidden
                      />
                      <span className="mb-1 inline-block rounded-full border border-[rgba(255,215,0,.25)] bg-[rgba(255,215,0,.1)] px-2.5 py-0.5 text-[0.75rem] text-gold">
                        {y}
                      </span>
                      <p className="text-sm leading-[1.85] text-muted2">{d}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              {/* ابزارها */}
              <Reveal delay={0.15}>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {[
                    { icon: Film, t: "Premiere Pro" },
                    { icon: PenTool, t: "هویت بصری" },
                    { icon: Code2, t: "Python" },
                    { icon: Bot, t: "AI" },
                    { icon: BarChart3, t: "Data" },
                  ].map((tag) => (
                    <span
                      key={tag.t}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line bg-[rgba(255,215,0,.04)] px-4 py-2 text-xs text-muted2 transition-colors hover:border-lineh hover:text-gold"
                    >
                      <tag.icon className="size-3.5 text-gold" />
                      {tag.t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ═══ ۸: پرسش‌های پرتکرار ═══ */}
        <section id="faq" className="mt-16 scroll-mt-24">
          <Reveal>
            <SectionHead
              label="پرسش‌های پرتکرار"
              title="هر چه احتمالاً می‌پرسی"
              desc="اگر جوابِ سؤالت اینجا نبود، یک پیام بفرست؛ زیر ۸ ساعت جواب می‌دهم."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mx-auto mt-8 max-w-[760px]">
              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    q: "یک نماهنگ چقدر زمان می‌برد؟",
                    a: "بسته به ایده و مدت، معمولاً بین یک تا سه هفته. از نخستین گفت‌وگو، زمان دقیق را قبل از شروع مشخص می‌کنم و به آن پایبند می‌مانم.",
                  },
                  {
                    q: "قیمت‌ها چطور محاسبه می‌شود؟",
                    a: "پروژه‌محور، نه ساعتی. بعد از شنیدن قصه‌ات، پیشنهاد شفاف با قیمتِ قطعی می‌دهم — بدون هزینه‌ی پنهان و بدون معما.",
                  },
                  {
                    q: "فقط نماهنگ می‌سازی؟",
                    a: "نه؛ تدوین هر نوع ویدیو، ریل و تیزر تبلیغاتی، موشن گرافیک، پوستر و هویت بصری هم بخشی از کارهای روزانه‌ی استودیو است.",
                  },
                  {
                    q: "فرآیند همکاری چطور پیش می‌رود؟",
                    a: "چهار قدم: شنیدن، پیشنهاد، ساختن، تحویل. در تمام مسیر در جریان کار هستی و نسخه‌های میانی را می‌بینی.",
                  },
                  {
                    q: "از کجا شروع کنیم؟",
                    a: "از فرم پایین صفحه یا شبکه‌های اجتماعی. کمتر از ۸ ساعت جواب می‌دهم؛ گفت‌وگوی اول کاملاً رایگان است.",
                  },
                ].map((f, i) => (
                  <AccordionItem
                    key={f.q}
                    value={`faq-${i}`}
                    className="mb-3 rounded-[16px] border border-line bg-[rgba(255,255,255,.02)] px-5 transition-colors data-[state=open]:border-lineh"
                  >
                    <AccordionTrigger className="py-4 text-right font-sans text-[0.95rem] font-bold text-white hover:no-underline hover:text-gold">
                      <span className="inline-flex items-center gap-3">
                        <span className="text-[0.7rem] text-gold/50">
                          {(i + 1).toLocaleString("fa-IR", { minimumIntegerDigits: 2 })}
                        </span>
                        {f.q}
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-5 leading-[1.95] text-muted2">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </Reveal>
        </section>

        {/* ═══ ۹: CTA نهایی ═══ */}
        <Reveal className="mt-20">
          <div className="conic-frame relative overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_30%_20%,rgba(255,215,0,.06),transparent_55%),radial-gradient(circle_at_75%_85%,rgba(255,140,0,.05),transparent_55%),rgba(255,215,0,.02)] px-8 py-16 text-center max-[720px]:px-6 max-[720px]:py-12">
            <span
              className="pointer-events-none absolute inset-0 z-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,215,0,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,215,0,.035) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
                maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)",
                WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 100%)",
              }}
              aria-hidden
            />
            <div className="relative z-1 flex flex-col items-center">
              <div className="hs-label mx-auto justify-center">
                <span className="bdot" />
                شروع همکاری
              </div>
              <h2 className="font-sans text-[clamp(1.5rem,4vw,2.6rem)] font-bold text-[#efefef]">
                قصه‌ی بعدی، <span className="gold-shimmer">قصه‌ی توست</span>
              </h2>
              <p className="mt-3 text-[.95rem] leading-8 text-muted2">
                یک پیام بفرست؛ بقیه‌اش با من — از ایده تا قابِ نهایی.
              </p>
              <a
                href="#contact"
                className="ctap-pulse relative mt-7 inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-br from-[#ffd700] to-[#ffaa00] px-8 py-3 font-bold text-black shadow-[0_4px_28px_rgba(255,165,0,.3)] transition-transform duration-300 hover:-translate-y-1 hover:scale-[1.03]"
              >
                <span className="ctashine" aria-hidden />
                <Sparkles className="size-4" />
                همین حالا شروع کن
                <ArrowLeft className="size-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </main>

      {/* ═══ ۱۰: تماس ═══ */}
      <section id="contact" className="mx-auto w-[90%] max-w-[1300px] scroll-mt-24 px-[15px] pt-20">
        <Reveal>
          <SectionHead
            label="تماس"
            title="بیا قصه‌ات را شروع کنیم"
            desc="هر کدام از این مسیرها را که راحت‌تری انتخاب کن؛ برای همه‌شان یک نفر هستم: خودم."
          />
        </Reveal>

        {/* کارت‌های ارتباط */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: Send,
              t: "اینستاگرام",
              d: "پشت‌صحنه‌ها و نکات تدوین؛ دایرکت باز است",
              v: "دایرکت بده",
              href: "https://instagram.com/studio.ayar",
            },
            {
              icon: MessageCircleMore,
              t: "ایتا",
              d: "کانال استودیو عیار؛ نمونه‌کارهای تازه",
              v: "عضویت",
              href: "https://eitaa.com/AyarStudio",
            },
            {
              icon: Play,
              t: "آپارات",
              d: "آرشیو کامل نماهنگ‌ها و تیزرها",
              v: "تماشا",
              href: "https://aparat.com/AyarStudio",
            },
          ].map((m, i) => (
            <Reveal key={m.t} delay={0.08 * i}>
              <div
                {...spot}
                className="spot flex items-center justify-between gap-4 rounded-2xl border border-[rgba(255,255,255,.04)] bg-[rgba(0,0,0,.3)] px-5 py-4 transition-colors hover:border-[rgba(255,215,0,.15)] hover:bg-[rgba(255,215,0,.025)]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(255,215,0,.22)] bg-[rgba(255,215,0,.08)]">
                    <m.icon className="size-4 text-gold" />
                  </span>
                  <div>
                    <span className="block font-sans text-[0.95rem] font-bold text-white">{m.t}</span>
                    <span className="block text-xs text-muted2">{m.d}</span>
                  </div>
                </div>
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[96px] shrink-0 rounded-full border border-gold bg-[rgba(255,215,0,.1)] px-4 py-1.5 text-center text-[0.8rem] text-gold transition-colors hover:bg-gold hover:text-black"
                >
                  {m.v}
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center pb-4">
          <ContactForm />
        </div>
      </section>

      {/* ═══ فوتر ═══ */}
      <footer className="relative mt-auto overflow-hidden border-t border-line bg-gradient-to-b from-[#080812] to-bg pb-[calc(22px+env(safe-area-inset-bottom,0px))] pt-14">
        <span className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,215,0,.35)] to-transparent" aria-hidden />
        <div className="mx-auto flex max-w-[1200px] flex-col items-center px-5 text-center">
          <span className="ayar-logo-text text-glow font-sans text-4xl font-black">عیار</span>
          <p className="mt-2.5 max-w-[540px] text-[0.92rem] leading-7 text-[#aaa]">
            استودیو عیار؛ جایی که تصویر به عیارِ طلا می‌رسد.
          </p>

          <div className="mt-5 flex gap-3">
            {[
              { l: "اینستاگرام", href: "https://instagram.com/studio.ayar" },
              { l: "آپارات", href: "https://aparat.com/AyarStudio" },
              { l: "ایتا", href: "https://eitaa.com/AyarStudio" },
            ].map((s) => (
              <a
                key={s.l}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-11 items-center justify-center rounded-[13px] border border-line bg-[rgba(0,0,0,.35)] text-xs text-[#ccc] transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-[rgba(255,215,0,.08)] hover:text-gold hover:shadow-[0_6px_20px_rgba(255,215,0,.16)]"
                aria-label={s.l}
              >
                {s.l.slice(0, 2)}
              </a>
            ))}
          </div>

          <div className="mt-10 flex w-full flex-wrap justify-center gap-x-12 gap-y-6 text-right">
            {[
              {
                h: "دسترسی سریع",
                links: [
                  ["#hero", "خانه"],
                  ["#videos", "نماهنگ‌ها"],
                  ["#services", "خدمات"],
                  ["#faq", "پرسش‌ها"],
                  ["#contact", "تماس"],
                ],
              },
              {
                h: "کارهایی که می‌کنم",
                links: [
                  ["#services", "تدوین نماهنگ"],
                  ["#services", "عکاسی و فیلم‌برداری"],
                  ["#services", "هویت بصری"],
                  ["#services", "تولید محتوا"],
                ],
              },
              {
                h: "شبکه‌های اجتماعی",
                links: [
                  ["https://instagram.com/studio.ayar", "اینستاگرام"],
                  ["https://aparat.com/AyarStudio", "آپارات"],
                  ["https://eitaa.com/AyarStudio", "ایتا"],
                ],
              },
            ].map((col) => (
              <div key={col.h} className="min-w-[150px] flex-1 text-center">
                <h4 className="relative mb-4 inline-block text-[1.05rem] font-bold text-gold">
                  {col.h}
                  <span className="absolute -bottom-1.5 right-0 h-0.5 w-[35%] rounded bg-gradient-to-l from-gold to-transparent" aria-hidden />
                </h4>
                <ul className="list-none">
                  {col.links.map(([href, l]) => (
                    <li key={l} className="mb-2">
                      <a
                        href={href}
                        className="relative text-[0.87rem] text-[#aaa] transition-all duration-300 hover:pr-1.5 hover:text-gold"
                      >
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="بازگشت به بالا"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="my-5 flex size-12 items-center justify-center rounded-full border border-gold bg-[rgba(18,18,26,.9)] text-gold shadow-[0_2px_12px_rgba(0,0,0,.4)] transition-all duration-300 hover:-translate-y-1.5 hover:bg-gold hover:text-black hover:shadow-[0_0_22px_rgba(255,215,0,.42)]"
          >
            <ArrowUp className="size-5" />
          </button>

          <div className="w-full border-t border-[rgba(255,255,255,.07)] pt-5">
            <p className="text-[0.83rem] text-[#555]">
              تمامی حقوق برای <span className="text-gold">استودیو عیار — محمدحنان زارع</span> محفوظ
              است © ۱۴۰۴
            </p>
          </div>
        </div>
      </footer>

      <VideoPlayer video={playing} open={!!playing} onOpenChange={(v) => !v && setPlaying(null)} />
    </div>
  );
}

/** نوار پیشرفت اسکرول */
function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      if (ref.current) ref.current.style.width = `${max > 0 ? (h.scrollTop / max) * 100 : 0}%`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <div ref={ref} id="scroll-progress" style={{ width: 0 }} aria-hidden />;
}
