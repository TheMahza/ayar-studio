"use client";

import { useState } from "react";

const chapters = [
  {
    label: "اولین برش",
    title: "اولین میز تدوینم، صفحهٔ گوشی بود",
    text: "آموزش این‌شات رو از آپارات دنبال می‌کردم و هر چیزی رو که یاد می‌گرفتم روی فیلم‌های خودم امتحان می‌کردم. چند فریم جابه‌جا می‌شد و حس یک صحنه عوض می‌شد. دلم می‌خواست بفهمم چرا.",
    image: "62",
  },
  {
    label: "پشت دوربین",
    title: "وقتی تدوین از لحظهٔ فیلم‌برداری شروع شد",
    text: "بعد از گوشی رفتم سراغ پریمیر و فتوشاپ. برای «به نام پدر»، یکی از اولین پروژه‌های جدی‌ام، هم فیلم گرفتم و هم تدوین کردم. پای تدوین تازه می‌فهمیدم کجا به نمای نزدیک نیاز داشتم و کجا باید چند ثانیه بیشتر ضبط می‌کردم.",
    image: "81",
  },
  {
    label: "روزهای اول عیار",
    title: "از کارهای محزا تا شروع تیمی عیار",
    text: "اسفند ۱۴۰۲ رسانهٔ هنری محزا رو راه انداختم. تیر ۱۴۰۴ استودیو عیار رو به‌صورت تیمی شروع کردیم. برای همین وقتی از روزهای اول حرف می‌زنم، می‌گم «ما». امروز وقتی از همین سایت برای پروژه‌ات پیام می‌دی، خودم، محمدحنان، طرف گفت‌وگوت هستم.",
    image: "117",
  },
];

export function StoryChapters() {
  const [chapter, setChapter] = useState(0);
  const current = chapters[chapter];
  return (
    <section className="story-chapters" aria-label="فصل‌های داستان">
      <div className="story-controls" role="group" aria-label="انتخاب فصل">
        {chapters.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={index === chapter} onClick={() => setChapter(index)}>
            {label}
          </button>
        ))}
      </div>
      <div key={current.label} className="story-chapter" aria-live="polite">
        <img src={"/stills/" + current.image + ".jpg"} alt="" loading="lazy" width={640} height={360} />
        <div><h3>{current.title}</h3><p>{current.text}</p></div>
      </div>
    </section>
  );
}
