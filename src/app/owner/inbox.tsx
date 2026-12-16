"use client";
import { useState } from "react";
import { briefs, statuses, type Order } from "@/lib/brief";

const statusOptions = Object.entries(statuses).map(([value, name]) =>
  <option key={value} value={value}>{name}</option>,
);

function searchText(value: string) {
  return value.trim().toLowerCase().replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) % 16));
}

export function Inbox({ orders, save }: {
  orders: Order[];
  save: (order: Order) => Promise<void>;
}) {
  const [filter, setFilter] = useState("");
  const [query, setQuery] = useState("");
  const [pending, setPending] = useState<string>();
  const term = searchText(query);
  const visible = orders.filter(({ id, status, body }) =>
    (!filter || status === filter) &&
    [id, body.phone, body.name, body.topic].some((value) => searchText(value).includes(term)),
  );
  return (
    <div className="order-inbox">
      <div className="tools order-filters">
        <label>
          جست‌وجوی سفارش
          <input type="search" placeholder="نام، شماره، موضوع یا کد" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
        <label>
          وضعیت سفارش
          <select value={filter} onChange={(event) => setFilter(event.target.value)}>
            <option value="">همهٔ سفارش‌ها</option>
            {statusOptions}
          </select>
        </label>
      </div>
      {visible.length === 0 && <p>{orders.length ? "سفارشی با این جست‌وجو پیدا نشد." : "هنوز سفارشی ثبت نشده است."}</p>}
      {visible.map((order) => {
        const { id, status, created, body } = order;
        return (
          <details key={id} className="panel order-entry">
            <summary>
              <span>{body.topic}<small>{body.name} · {new Date(created).toLocaleDateString("fa-IR", { timeZone: "Asia/Tehran" })}</small></span>
              <span className="order-state">{statuses[status]}</span>
            </summary>
            <p>{briefs.find((brief) => brief.slug === body.service)?.title} · {body.kind} · {body.date || "زمان آزاد"}</p>
            <p className="order-details">{body.details}</p>
            <p><a href={"tel:" + body.phone}><bdi>{body.phone}</bdi></a> · کد سفارش <bdi>{id}</bdi></p>
            <form onSubmit={async (event) => {
              event.preventDefault();
              const form = new FormData(event.currentTarget);
              setPending(id);
              try {
                await save({
                  ...order,
                  status: form.get("status") as Order["status"],
                  note: String(form.get("note")),
                });
              } finally {
                setPending(undefined);
              }
            }}>
              <label>وضعیت<select name="status" defaultValue={status}>{statusOptions}</select></label>
              <label>یادداشت خصوصی<textarea name="note" maxLength={3000} defaultValue={order.note} /></label>
              <button className="primary" disabled={pending !== undefined}>ذخیرهٔ پیگیری</button>
            </form>
          </details>
        );
      })}
    </div>
  );
}
export function Guide(){return <section className="panel"><h2>پیش از انتشار نوشته</h2>
<p>۱. به سؤال خواننده فکر کن. «چطور راش‌های یک اجرا رو برای تدوین آماده کنیم؟» موضوع روشن‌تری از «چند نکته» داره. جواب کوتاه رو همون اول بنویس.</p>
<p>۲. در تحریریه عنوان جست‌وجو رو کوتاه و مخصوص همین صفحه بنویس. در توضیحات، یک یا دو جمله دربارهٔ چیزی که خواننده یاد می‌گیره اضافه کن. پیش‌نمایش رو روی گوشی هم بخون.</p>
<p>۳. برای هر بخش از تیتر سطح دو استفاده کن. بین کروشه‌های تصویر توضیحی از خود عکس بنویس. اگر مثال واقعی داری به صفحهٔ همون پروژه لینک بده.</p>
<p>۴. بعد از انتشار لینک مطلب رو باز کن. صفحه‌های منتشرشده به‌صورت خودکار در <a href="/sitemap.xml">نقشهٔ سایت</a> قرار می‌گیرن. آدرس نقشه رو در بخش Sitemaps سرچ کنسول ثبت کن و با URL Inspection وضعیت صفحه رو ببین.</p></section>}
