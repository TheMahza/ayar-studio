"use client";
import { usePathname } from "next/navigation";
import {
  House,
  Layers,
  Clapperboard,
  MessageCircle,
  UserRound,
} from "lucide-react";
const tabs = [
  ["/", "خانه", House],
  ["/portfolio", "نمونه‌کارها", Layers],
  ["/nemahang", "نماهنگ‌ها", Clapperboard],
  ["/order", "شروع همکاری", MessageCircle],
  ["/about", "دربارهٔ من", UserRound],
] as const;
export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="dock" aria-label="دسترسی سریع">
      {tabs.map(([url, label, Icon]) => {
        const here =
          path === url ||
          (url === "/portfolio" &&
            (path.startsWith("/portfolio/") || path === "/gallery"));
        return (
          <a
            key={url}
            href={url}
            aria-label={label}
            title={label}
            aria-current={here ? "page" : undefined}
          >
            <Icon strokeWidth={1.6} size={22} />
          </a>
        );
      })}
    </nav>
  );
}
