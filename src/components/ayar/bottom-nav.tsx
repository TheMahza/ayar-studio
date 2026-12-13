"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Home, Images, Music, PenTool, User } from "lucide-react";

/**
 * BottomNav — ناوبری پایین موبایل با pill لغزان (parts/bottom_nav.php + script.js)
 * فقط موبایل (CSS: display:none دسکتاپ).
 */
export function BottomNav() {
  const pathname = usePathname();
  const pillRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [ready, setReady] = useState(false);

  const items = [
    { href: "/", id: "home", label: "خانه", icon: Home },
    { href: "/portfolio", id: "portfolio", label: "نمونه‌کارها", icon: Images },
    { href: "/nemahang", id: "nemahang", label: "نماهنگ", icon: Music },
    { href: "/order", id: "order", label: "سفارش", icon: PenTool },
    { href: "/about", id: "about", label: "درباره", icon: User },
  ];

  const isActive = (href: string) => pathname === href || (href==="/portfolio" && (pathname.startsWith("/portfolio/")||pathname==="/gallery"));
  const [shown,show]=useState(false);
  useEffect(()=>{
    let last=window.scrollY;
    function direction(){
      const y=window.scrollY;
      if(Math.abs(y-last)<14 && y>12)return;
      show(y>60 && y<last);
      last=y;
    }
    window.addEventListener("scroll",direction,{passive:true});
    return ()=>window.removeEventListener("scroll",direction);
  },[pathname]);

  // جابه‌جایی pill روی آیتم فعال (مثل movePill در script.js)
  useEffect(() => {
    const pill = pillRef.current;
    const inner = innerRef.current;
    if (!pill || !inner) return;

    const movePill = (el: HTMLElement | null, animate: boolean) => {
      if (!el) return;
      const barRect = inner.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      if (!animate) pill.style.transition = "none";
      pill.style.left = elRect.left - barRect.left + "px";
      pill.style.width = elRect.width + "px";
      if (!animate) {
        requestAnimationFrame(() => {
          pill.style.transition = "";
        });
      }
    };

    const active = inner.querySelector<HTMLElement>(".bnav-item.active");
    requestAnimationFrame(() => {
      movePill(active, false);
      setReady(true);
    });

    const onResize = () =>
      movePill(inner.querySelector<HTMLElement>(".bnav-item.active"), false);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pathname]);

  return (
    <nav className="bottom-nav" data-shown={shown} aria-label="ناوبری موبایل">
      <div className="bnav-inner" ref={innerRef}>
        <div
          className="bnav-pill"
          id="bnav-pill"
          ref={pillRef}
          style={{ opacity: ready && items.some(it=>isActive(it.href)) ? undefined : 0 }}
          aria-hidden
        />
        {items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            id={`bnav-${it.id}`}
            className={`bnav-item${isActive(it.href) ? " active" : ""}`}
            aria-current={isActive(it.href) ? "page" : undefined}
          >
            <it.icon aria-hidden />
            <span className="bnav-label">{it.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
