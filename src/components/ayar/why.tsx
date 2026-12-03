"use client";

import { Gem, MessageCircle, Clock, Headset } from "lucide-react";
import { Reveal } from "@/components/ayar/reveal";

/**
 * WhySection — چرا استودیو عیار؟ (index.php بخش ۵)
 */
const REASONS = [
  {
    icon: Gem,
    title: "کیفیت بدون مصالحه",
    desc: "هر پروژه با دقت و وسواس بالا تولید می‌شود، بدون عجله در کار",
  },
  {
    icon: MessageCircle,
    title: "ارتباط شفاف",
    desc: "در تمام مراحل پروژه در جریان کار قرار می‌گیرید و نظرتان اعمال می‌شود",
  },
  {
    icon: Clock,
    title: "تحویل به‌موقع",
    desc: "زمان‌بندی مشخص از ابتدا تعیین و به آن پایبند می‌مانیم",
  },
  {
    icon: Headset,
    title: "پشتیبانی پس از تحویل",
    desc: "کار ما با تحویل فایل تمام نمی‌شود، همراه شما باقی می‌مانیم",
  },
];

export function WhySection() {
  return (
    <section className="home-section hs-why">
      <div className="container">
        <div className="hs-label">
          <span className="bdot" /> چرا ما؟
        </div>
        <h2 className="hs-title">چرا استودیو عیار را انتخاب کنید؟</h2>
        <div className="why-grid">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} className="why-card" delay={0.05 + i * 0.05}>
              <div className="why-icon">
                <r.icon aria-hidden />
              </div>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
