"use client";
import { useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
export function Brief({ services }: { services: string[] }) {
  const [service, pick] = useState(services[0]);
  const [note, write] = useState("");
  const [date, plan] = useState("");
  const [status, notify] = useState("");
  const preview = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(preview.current!.value);
      notify("کپی شد. حالا متن را در ایتا بفرست.");
    } catch {
      preview.current?.select();
      notify("متن انتخاب شد. از گزینهٔ کپی استفاده کن.");
    }
  }
  return (
    <details className="brief" onChange={() => notify("")}>
      <summary>متن پیامم رو آماده کنم</summary>
      <div>
        <label>
          نوع پروژه
          <select value={service} onChange={(e) => pick(e.target.value)}>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
        <label>
          زمان مورد نظر
          <input
            placeholder="مثلاً تا پایان ماه"
            value={date}
            onChange={(e) => plan(e.target.value)}
          />
        </label>
        <label>
          موضوع و محل انتشار
          <textarea
            rows={3}
            value={note}
            onChange={(e) => write(e.target.value)}
          />
        </label>
        <label>
          پیش‌نمایش پیام
          <textarea
            ref={preview}
            readOnly
            rows={4}
            value={[
              "سلام محزا، برای " + service + " می‌خواستم باهات صحبت کنم.",
              note.trim(),
              date.trim() ? "زمان مورد نظرم " + date.trim() + " هست." : "",
            ]
              .filter(Boolean)
              .join("\n")}
          />
        </label>
        <div className="order-actions">
          <button type="button" onClick={copy}>
            {status.startsWith("کپی") ? <Check /> : <Copy />}کپی متن
          </button>
          <a
            href="https://eitaa.com/mahzaadmin"
            target="_blank"
            rel="noopener noreferrer"
          >
            باز کردن ایتا ←
          </a>
        </div>
        <small role="status">
          {status || "متن فقط روی دستگاه خودت آماده می‌شه. ارسالش با خودته."}
        </small>
      </div>
    </details>
  );
}
