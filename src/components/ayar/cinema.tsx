"use client";
import { useEffect, useRef, useState } from "react";
import { MessagesSquare, PencilRuler, Clapperboard, ListChecks, Play } from "lucide-react";
import type { publishedProjects } from "@/lib/studio-content";

type Project = Awaited<ReturnType<typeof publishedProjects>>[number];
const steps = [
  [MessagesSquare, "شناخت و گفت‌وگو", "برای چه کسی می‌سازیم؟ از مخاطب، هدف و چیزی که در ذهن داری بگو. حتی یک نمونه یا چند خط توضیح برای شروع کافی است."],
  [PencilRuler, "مشاوره و طراحی مسیر", "مواد اولیه را مرور می‌کنیم و دربارهٔ سبک، خروجی، هزینه و زمان‌بندی به توافق می‌رسیم."],
  [Clapperboard, "تولید و اجرا", "با توجه به مسیر انتخابی، سراغ تدوین راش‌ها، فیلم‌برداری یا طراحی سایت می‌رویم و نسخهٔ اولیه را آماده می‌کنیم."],
  [ListChecks, "بازبینی و تحویل نهایی", "نسخهٔ اولیه را باهم می‌بینیم. بعد از مرور بازخوردها، اصلاحات را انجام می‌دهیم و خروجی مناسب انتشار را تحویل می‌دهیم."],
] as const;

export function Frame({project}: {project:Project}) {
  const preview = useRef<HTMLVideoElement>(null);
  function play() {
    if (!preview.current || !matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) return;
    const player = preview.current;
    if (!player.getAttribute("src")) player.src = project.media + "#t=7";
    player.play().catch(() => player.classList.remove("playing"));
  }
  function stop() {
    preview.current?.pause();
    preview.current?.classList.remove("playing");
  }
  return <a className="still" href={'/portfolio/'+project.id} onMouseEnter={play} onMouseLeave={stop}
    onClick={event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      document.querySelectorAll<HTMLElement>(".still").forEach(frame => frame.style.viewTransitionName="");
      event.currentTarget.style.viewTransitionName="project-frame";
    }}>
    {project.poster ? <img loading="lazy" src={project.poster} alt=""/> : project.video ?
      <video src={project.media+"#t=0.4"} muted playsInline preload="metadata"/> : <img src={project.media} alt=""/>}
    {project.video && <video className="preview" ref={preview} muted playsInline loop preload="none"
      onPlaying={e=>e.currentTarget.classList.add("playing")}/>}
    <span className="caption">{project.title}<Play size={16} fill="currentColor"/></span>
  </a>;
}

export function FilmArchive({projects}: {projects:Project[]}) {
  return projects.length ? <div className="negative">{projects.map(project =>
    <Frame project={project} key={project.id}/>)}</div> : <a href="https://ayarst.ir/nemahang">مشاهدهٔ آرشیو عیار ←</a>;
}

export function Collaboration({projects}: {projects:Project[]}) {
  const [active,setActive] = useState(0);
  const touch = useRef<{x:number;y:number}|null>(null);
  const section = useRef<HTMLElement>(null);
  useEffect(()=>{
    const items = Array.from(section.current!.querySelectorAll(".scene"));
    let pending = 0;
    function update() {
      pending = 0;
      const line = innerHeight * (innerWidth <= 760 ? .69 : .5);
      const distances = items.map(el => {
        const rect = el.getBoundingClientRect();
        return Math.abs(rect.top + rect.height/2 - line);
      });
      setActive(distances.indexOf(Math.min(...distances)));
    }
    function queue() { if (!pending) pending = requestAnimationFrame(update); }
    update();
    window.addEventListener("scroll",queue,{passive:true});
    window.addEventListener("resize",queue);
    return ()=>{window.removeEventListener("scroll",queue);window.removeEventListener("resize",queue);cancelAnimationFrame(pending)};
  },[]);
  return <section ref={section} className="studio-wrap sequence" id="process">
    <h2>فرایند همکاری</h2>
    <div className="sequence-body">
      {projects.length === 4 && <div className="gate"
        onTouchStart={event=>{
          const point = event.touches[0];
          touch.current = event.touches.length===1 ? {x:point.clientX,y:point.clientY} : null;
        }}
        onTouchCancel={()=>{touch.current=null}}
        onTouchEnd={event=>{
          const start=touch.current;
          touch.current=null;
          if (!start || innerWidth>760) return;
          const point=event.changedTouches[0];
          const dx=point.clientX-start.x;
          if (Math.abs(dx)<38 || Math.abs(dx)<1.5*Math.abs(point.clientY-start.y)) return;
          const target=section.current?.querySelectorAll(".scene")[active+Math.sign(dx)];
          if (!target) return;
          const rect=target.getBoundingClientRect();
          window.scrollBy({top:rect.top+rect.height/2-innerHeight*.69,
            behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
        }}>
        <div className="strip" style={{"--step":active} as React.CSSProperties}>
          {projects.map((project,i)=><div className={i===active?"exposed":""} key={project.id}>
            <Frame project={project}/>
          </div>)}
        </div>
      </div>}
      <div className="scenes">{steps.map(([Icon,title,body],i)=>
        <div key={title} className="scene" aria-current={active===i?"step":undefined}>
          <div><Icon strokeWidth={1.4}/><span>{String(i+1).padStart(2,"0")}</span></div>
          <h3>{title}</h3><p>{body}</p>
        </div>)}</div>
    </div>
  </section>;
}
