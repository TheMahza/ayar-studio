"use client";
import { useEffect, useRef, useState } from "react";
import {
  MessagesSquare,
  PencilRuler,
  Clapperboard,
  ListChecks,
  Play,
} from "lucide-react";
import type { publishedProjects } from "@/lib/studio-content";

type Project = Awaited<ReturnType<typeof publishedProjects>>[number];
const steps = [
  [
    MessagesSquare,
    "شناخت و گفت‌وگو",
    "برای چه کسی می‌سازیم؟ از مخاطب، هدف و چیزی که در ذهن داری بگو. حتی یک نمونه یا چند خط توضیح برای شروع کافی است.",
  ],
  [
    PencilRuler,
    "مشاوره و طراحی مسیر",
    "مواد اولیه را مرور می‌کنیم و دربارهٔ سبک، خروجی، هزینه و زمان‌بندی به توافق می‌رسیم.",
  ],
  [
    Clapperboard,
    "تولید و اجرا",
    "با توجه به مسیر انتخابی، سراغ تدوین راش‌ها، فیلم‌برداری یا طراحی سایت می‌رویم و نسخهٔ اولیه را آماده می‌کنیم.",
  ],
  [
    ListChecks,
    "بازبینی و تحویل نهایی",
    "نسخهٔ اولیه را باهم می‌بینیم. بعد از مرور بازخوردها، اصلاحات را انجام می‌دهیم و خروجی مناسب انتشار را تحویل می‌دهیم.",
  ],
] as const;

export function Frame({ project }: { project: Project }) {
  const preview = useRef<HTMLVideoElement>(null);
  function play() {
    if (
      !preview.current ||
      !matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)")
        .matches
    )
      return;
    const player = preview.current;
    if (!player.getAttribute("src")) player.src = project.media + "#t=7";
    player.play().catch(() => player.classList.remove("playing"));
  }
  function stop() {
    preview.current?.pause();
    preview.current?.classList.remove("playing");
  }
  return (
    <a
      aria-label={project.title}
      className="still"
      href={"/portfolio/" + project.id}
      onMouseEnter={play}
      onMouseLeave={stop}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
          return;
        document
          .querySelectorAll<HTMLElement>(".still")
          .forEach((frame) => (frame.style.viewTransitionName = ""));
        event.currentTarget.style.viewTransitionName = "project-frame";
      }}
    >
      {project.poster ? (
        <img loading="lazy" src={project.poster} alt="" />
      ) : project.video ? (
        <video
          src={project.media + "#t=0.4"}
          muted
          playsInline
          preload="metadata"
        />
      ) : (
        <img src={project.media} alt="" />
      )}
      {project.video && (
        <video
          className="preview"
          ref={preview}
          muted
          playsInline
          loop
          preload="none"
          onPlaying={(e) => {
            if (!e.currentTarget.paused)
              e.currentTarget.classList.add("playing");
          }}
        />
      )}
      <span className="caption">
        {project.title}
        <Play size={16} fill="currentColor" />
      </span>
    </a>
  );
}

export function FilmArchive({ projects }: { projects: Project[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  return projects.length ? (
    <>
      <div
        className="negative"
        ref={rail}
        onScroll={(e) => {
          const row = e.currentTarget;
          const stride = row.children[0].getBoundingClientRect().width + 10;
          setAt(
            Math.min(
              projects.length - 1,
              Math.round(Math.abs(row.scrollLeft) / stride),
            ),
          );
        }}
      >
        {projects.map((project) => (
          <Frame project={project} key={project.id} />
        ))}
      </div>
      <div className="dots">
        {projects.map((p, i) => (
          <button
            key={p.id}
            aria-label={p.title}
            aria-pressed={i === at}
            onClick={() =>
              rail.current?.children[i].scrollIntoView({
                block: "nearest",
                inline: "start",
                behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
                  ? "instant"
                  : "smooth",
              })
            }
          />
        ))}
      </div>
    </>
  ) : (
    <a href="https://ayarst.ir/nemahang">مشاهدهٔ آرشیو عیار ←</a>
  );
}

export function Collaboration({
  projects,
  dedicated = false,
}: {
  projects: Project[];
  dedicated?: boolean;
}) {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const rows = Array.from(section.current!.querySelectorAll(".scene"));
    let pending = 0;
    function update() {
      pending = 0;
      const distances = rows.map((row) => {
        const box = row.getBoundingClientRect();
        return Math.abs(box.top + box.height / 2 - innerHeight * 0.46);
      });
      setActive(distances.indexOf(Math.min(...distances)));
    }
    function queue() {
      if (!pending) pending = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      cancelAnimationFrame(pending);
    };
  }, []);
  return (
    <section ref={section} className="studio-wrap sequence" id="process">
      <div className="studio-heading">
        {dedicated ? <h1>فرایند همکاری</h1> : <h2>فرایند همکاری</h2>}
        <a href="/process#questions">پرسش‌های رایج ←</a>
      </div>
      <div className="scenes">
        {steps.map(([Icon, title, body], i) => (
          <article
            key={title}
            className="scene"
            aria-current={active === i ? "step" : undefined}
          >
            <header>
              <Icon strokeWidth={1.4} />
              <span>۰{(i + 1).toLocaleString("fa-IR")}</span>
              <h3>{title}</h3>
            </header>
            <p>
              {body}
              {dedicated && (
                <small>
                  {
                    [
                      "از تو می‌پرسیم مخاطبت بعد از دیدن کار، چه چیزی رو باید به خاطر بسپره؟",
                      "پیش از اجرا مشخص می‌کنیم چه فایل‌هایی لازمه و هر کدوم رو چه کسی آماده می‌کنه.",
                      "نسخهٔ اول رو که دیدی، می‌تونی بخش‌هایی رو که به نظرت نیاز به تغییر دارن مشخص کنی.",
                      "مثلاً اگر ویدیو برای نمایشگر سالن و گوشی لازمه، موقع تحویل هر دو نسخه رو بررسی می‌کنیم.",
                    ][i]
                  }
                </small>
              )}
            </p>
            {projects[i] && (
              <aside>
                <Frame project={projects[i]} />
              </aside>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
