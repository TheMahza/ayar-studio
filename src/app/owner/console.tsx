"use client";
import {Inbox,Guide} from "./inbox"; import {FileManager} from "./files";import type {Order} from "@/lib/brief"; import {Inbox as Mail,BookOpen} from "lucide-react";
import { useState } from "react";
import { parse } from "yaml";
import {
  ChartNoAxesCombined,
  NotebookPen,
  SlidersHorizontal,
  Images,
  LogOut,
  ArrowUpLeft,
  Clock3,
  Eye,
  Users,
  Play,
  Upload,
  LockKeyhole,
  FolderOpen,
} from "lucide-react";
import type { Entry, Settings, stats } from "@/lib/desk";
import { Prose } from "@/components/ayar/prose";
import { Deployment } from "./deployment";

const fa = (n: number) => Math.round(n).toLocaleString("fa-IR");
const time = (n: number) =>
  n < 60
    ? fa(n) + " ثانیه"
    : fa(Math.floor(n / 60)) + " دقیقه و " + fa(n % 60) + " ثانیه";
async function request(action: string, data: BodyInit) {
  const r = await fetch("/api/owner?do=" + action, {
    method: "POST",headers:{"X-AYAR-Owner":"1"},
    body: data,
  });
  if (!r.ok)
    throw Error(
      r.status === 429
        ? "یک دقیقه صبر کن."
        : r.status === 401
          ? "کلید ورود درست نیست."
          : r.status === 403
            ? "دوباره وارد شو."
            : "ذخیره انجام نشد. اندازه و قالب فایل یا اطلاعات فرم را بررسی کن.",
    );
  return r.json();
}
export function Login() {
  const [error, set] = useState("");
  return (
    <main className="backstage login">
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          try {
            await request(
              "login",
              String(new FormData(e.currentTarget).get("key")),
            );
            location.reload();
          } catch (err) {
            set(String(err));
          }
        }}
      >
        <a href="/">
          <img src="/uploads/logo-horizontal.png" width="146" alt="عیار" />
        </a>
        <LockKeyhole />
        <h1>ورود به اتاق مدیریت</h1>
        <label>
          کلید مالک
          <input
            required
            type="password"
            dir="ltr"
            name="key"
            autoComplete="current-password"
          />
        </label>
        <button className="primary">ورود به پنل</button>
        <p role="alert">{error}</p>
      </form>
    </main>
  );
}
const tabs = ["گزارش بازدید", "تحریریه", "آرشیو آثار", "تنظیمات سایت","سفارش‌ها","راهنمای سئو","انتشار سایت","فایل‌ها"];
const empty: Entry = {
  title: "",
  body: "",
  cover: "",
  id: "",
  category: "یادداشت",
  published: false,
};
type Props = {orders:Order[];
  settings: Settings;
  posts: Entry[];
  visits: ReturnType<typeof stats>;
  services: { title: string; intro: string }[];
  works: { id: string; title: string; poster?: string }[];
};
async function upload(file: File) {
  if (file.size > 11000000)
    throw Error("حجم هر تصویر باید کمتر از ۱۱ مگابایت باشد.");
  return (await request("image", file)).url as string;
}
export function Console({orders,settings, posts, visits, services, works }: Props) {
  const [orderList, setOrders] = useState(orders);
  const [articleQuery, setArticleQuery] = useState("");
  const [articleStatus, setArticleStatus] = useState("all");
  const freshOrders = orderList.filter((order) => order.status === "new").length;
  const [tab, go] = useState(0),
    [cfg, config] = useState(settings),
    [post, edit] = useState(empty),
    [list, refresh] = useState(posts);
  const [message, set] = useState(""),
    [busy, wait] = useState(false),
    [md, file] = useState<File>(),
    [assets, add] = useState<File[]>([]);
  const [days, range] = useState(30),
    [stamp] = useState(() => Date.now()),
    [filter, select] = useState("");
  const rows = visits.filter(
    (v) => stamp - v.stamp < days * 86400000 && (!filter || filter === v.sid),
  );
  const pages = rows.filter((v) => !v.work),
    plays = rows.filter((v) => v.work);
  const names = new Map(
    works.map((w) => [w.id, cfg.works[w.id]?.title || w.title]),
  );
  const bins = Array.from({ length: days === 1 ? 12 : days }, (_, i) => {
    const period = days === 1 ? 7200000 : 86400000;
    const end = stamp - i * period;
    return {
      end,
      n: pages.filter((v) => v.stamp > end - period && v.stamp <= end).length,
    };
  });
  const peak = Math.max(1, ...bins.map((b) => b.n));
  const ranking = [...new Set(pages.map((v) => v.path))]
    .map((path) => ({ path, n: pages.filter((v) => v.path === path).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 5);
  const summary = [...new Set(plays.map((p) => p.work))]
    .map((id) => {
      const matched = plays.filter((p) => p.work === id);
      return {
        id,
        count: matched.length,
        seconds: matched.reduce((n, p) => n + p.seconds, 0),
        percent: matched.reduce((n, p) => n + p.percent, 0) / matched.length,
      };
    })
    .sort((a, b) => b.seconds - a.seconds);
  async function run(fn: () => Promise<void>) {
    wait(true);
    set("");
    try {
      await fn();
    } catch (err) {
      set(String(err));
    } finally {
      wait(false);
    }
  }
  function save() {
    return run(async () => {
      await request("settings", JSON.stringify(cfg));
      set("تغییرات سایت ذخیره شد.");
    });
  }
  function savePost(published: boolean) {
    return run(async () => {
      if (!post.title.trim() || !post.body.trim())
        throw Error("عنوان و متن را کامل کن.");
      const data = { ...post, id: post.id || crypto.randomUUID(), published };
      await request("post", JSON.stringify(data));
      edit(data);
      refresh([data, ...list.filter((a) => a.id !== data.id)]);
      set(
        published
          ? "مطلب منتشر شد."
          : "پیش‌نویس ذخیره شد و در سایت نمایش داده نمی‌شود.",
      );
    });
  }
  async function readNote() {
    if (!md) return;
    let body = (await md.text()).replace(/\r/g, "").replace(/^\uFEFF/, "");
    const front = body.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
    const meta = front ? parse(front[1], { maxAliasCount: 20 }) || {} : {};
    body = body.slice(front?.[0].length || 0).trim();
    if (meta.visibility === "private" || meta.private === true)
      throw Error(
        "این یادداشت در آبسیدین خصوصی است. برای انتشار یک نسخهٔ عمومی بساز.",
      );
    const heading = body.match(/^# (.+)$/m);
    const title = String(
      meta.title || heading?.[1] || md.name.replace(/\.md$/i, ""),
    );
    if (heading && heading[1].trim() === title)
      body = body.replace(heading[0], "").trim();
    const refs = new Map<string, File>(),
      missing: string[] = [];
    const locate = (raw: string) => {
      const path = decodeURIComponent(
        raw
          .replace(/^!?(\[\[)|\]\]$/g, "")
          .split("|")[0]
          .trim()
          .replace(/^<|>$/g, ""),
      )
        .replace(/^([.]+\/)+/, "")
        .normalize("NFC");
      const exact = assets.filter((f) =>
        (f.webkitRelativePath || f.name).normalize("NFC").endsWith("/" + path),
      );
      const matches = exact.length
        ? exact
        : assets.filter(
            (f) => f.name.normalize("NFC") === path.split("/").pop(),
          );
      if (matches.length !== 1) {
        missing.push(path);
        return "";
      }
      refs.set(path, matches[0]);
      return path;
    };
    const cover =
      meta.cover || meta.image ? locate(String(meta.cover || meta.image)) : "";
    const pieces = body.split(
      /(\x60\x60\x60[\s\S]*?\x60\x60\x60|\x60[^\x60\n]+\x60)/g,
    );
    const keys: string[] = [];
    body = pieces
      .map((part, n) =>
        n % 2
          ? part
          : part
              .replace(
                /!\[\[([^\]]+)\]\]|!\[([^\]]*)\]\(([^)]+)\)/g,
                (_, wiki, alt, path) => {
                  const key = locate(wiki || path);
                  keys.push(key);
                  return (
                    "![" +
                    (alt || key.split("/").pop() || "تصویر") +
                    "](@@asset" +
                    (keys.length - 1) +
                    "@@)"
                  );
                },
              )
              .replace(/\[\[([^\]]+)\]\]/g, (_, x) => x.split("|").pop()),
      )
      .join("");
    if (missing.length)
      throw Error(
        "پیوست پیدا نشد یا تکراری است، پوشهٔ درست را انتخاب کن: " +
          missing.join("، "),
      );
    const urls = new Map<string, string>();
    for (const [name, img] of refs) urls.set(name, await upload(img));
    keys.forEach((name, i) => {
      body = body.replace("@@asset" + i + "@@", urls.get(name)!);
    });
    edit({
      ...empty,
      title,
      body,
      category: String(
        meta.category ||
          (Array.isArray(meta.tags) ? meta.tags[0] : meta.tags) ||
          "یادداشت",
      ),
      seoTitle:String(meta.seoTitle||""),description:String(meta.description||""),cover: urls.get(cover) || urls.values().next().value || "",
    });
    set(
      "پیش‌نمایش آماده است. " +
        fa(refs.size) +
        " عکس وارد شد. هنوز منتشر نشده.",
    );
  }
  const buttons = (
    <button className="primary" disabled={busy} onClick={save}>
      ذخیرهٔ تغییرات
    </button>
  );
  return (
    <main className="backstage">
      <aside>
        <a href="/">
          <img
            width="145"
            src="/uploads/logo-horizontal.png"
            alt="استودیو عیار"
          />
        </a>
        <nav>
          {tabs.map((t, i) => {
            const Icon = [
              ChartNoAxesCombined,
              NotebookPen,
              Images,
              SlidersHorizontal,Mail,BookOpen,Upload,FolderOpen,][i];
            return (
              <button
                key={i}
                aria-pressed={tab === i}
                onClick={() => {
                  go(i);
                  set("");
                }}
              >
                <Icon />
                {t}
              </button>
            );
          })}
        </nav>
        <button
          onClick={() =>
            run(async () => {
              await request("logout", "");
              location.reload();
            })
          }
        >
          <LogOut />
          خروج
        </button>
      </aside>
      <section className="desk">
        <header>
          <h1>{tabs[tab]}</h1>
          <a href="/" target="_blank" rel="noopener">
            نمایش سایت <ArrowUpLeft />
          </a>
        </header>
        {(busy || message) && (
          <p className="notice" role="status">
            {busy ? "در حال پردازش…" : message}
          </p>
        )}
        {tab === 7 && <FileManager />}
        {tab === 4 && <Inbox orders={orderList} save={async ({ id, status, note }) => {
          try {
            await request("order", JSON.stringify({ id, status, note }));
            setOrders((previous) => previous.map((order) =>
              order.id === id ? { ...order, status, note } : order,
            ));
            set("پیگیری ذخیره شد.");
          } catch (error) {
            set(String(error));
          }
        }} />}
        {tab === 5 && <Guide />}
        {tab === 6 && <Deployment />}
        {tab === 0 && (
          <>
            <section className="panel order-overview">
              <div>
                <h2>سفارش‌های سایت</h2>
                <p>{fa(freshOrders)} سفارش تازه از {fa(orderList.length)} سفارش</p>
              </div>
              <button className="primary" onClick={() => { go(4); set(""); }}>
                <Mail size={18} aria-hidden="true" />
                مشاهدهٔ سفارش‌ها
              </button>
            </section>
            <div className="tools">
              {[1, 7, 30].map((n) => (
                <button
                  key={n}
                  aria-pressed={days === n}
                  onClick={() => range(n)}
                >
                  {fa(n)} روز
                </button>
              ))}
              <button onClick={() => location.reload()}>به‌روزرسانی</button>
              {filter && (
                <button onClick={() => select("")}>همهٔ نشست‌ها ×</button>
              )}
            </div>
            <div className="metrics">
              {[
                ["نشست", fa(new Set(rows.map((v) => v.sid)).size)],
                ["بازدید صفحه", fa(pages.length)],
                ["پخش ویدیو", fa(plays.length)],
                ["زمان تماشا", time(plays.reduce((s, v) => s + v.seconds, 0))],
              ].map(([t, n], i) => {
                const Icon = [Users, Eye, Play, Clock3][i];
                return (
                  <section key={i}>
                    <Icon />
                    <span>{t}</span>
                    <b>{n}</b>
                  </section>
                );
              })}
            </div>
            <div className="split">
              <div className="panel">
                <h2>روند بازدید</h2>
                <p>
                  {days === 1 ? "بازه‌های دو ساعته" : "بازه‌های ۲۴ ساعته"} · از
                  راست به چپ
                </p>
                <div className="graph">
                  {[...bins].reverse().map((b) => (
                    <div
                      key={b.end}
                      title={
                        new Date(b.end).toLocaleString("fa-IR", {
                          timeZone: "Asia/Tehran",
                        }) +
                        " · " +
                        fa(b.n)
                      }
                    >
                      <i
                        style={{
                          height: Math.max(1, (100 * b.n) / peak) + "%",
                        }}
                      >
                        {b.n > 0 && days < 30 && <span>{fa(b.n)}</span>}
                      </i>
                    </div>
                  ))}
                </div>
              </div>
              <div className="panel">
                <h2>صفحه‌های پربازدید</h2>
                {!ranking.length && (
                  <p>با اولین بازدید، گزارش اینجا نمایش داده می‌شود.</p>
                )}
                {ranking.map((p) => (
                  <div className="route-row" key={p.path}>
                    <bdi dir="ltr">{p.path}</bdi>
                    <span>{fa(p.n)} بازدید</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel">
              <h2>تماشای آثار</h2>
              {!summary.length && <p>هنوز پخشی در این بازه ثبت نشده.</p>}
              {summary.map((v) => (
                <div className="ranking" key={v.id}>
                  <strong>{names.get(v.id) || v.id}</strong>
                  <span>
                    {fa(v.count)} پخش · {time(v.seconds)}
                  </span>
                  <meter min={0} max={100} value={v.percent} />
                  <span>میانگین {fa(v.percent)}٪</span>
                </div>
              ))}
            </div>
            <div className="panel">
              <h2>مسیر بازدیدها</h2>
              <p>
                روی شناسه بزن تا فقط همان نشست را ببینی. درصد برای صفحه عمق
                اسکرول و برای ویدیو سهم تماشا را نشان می‌دهد. حداکثر ۲۰۰۰ رکورد
                اخیر.
              </p>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      {[
                        "نشست",
                        "صفحه یا اثر",
                        "مدت",
                        "درصد",
                        "آخرین فعالیت",
                      ].map((t) => (
                        <th key={t}>{t}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((v) => (
                      <tr key={v.id}>
                        <td>
                          <button onClick={() => select(v.sid)}>
                            {v.sid.slice(0, 7)}
                          </button>
                        </td>
                        <td dir="auto">
                          {v.work ? names.get(v.work) || v.work : v.path}
                        </td>
                        <td>{time(v.seconds)}</td>
                        <td>{fa(v.percent)}٪</td>
                        <td>
                          {new Date(v.stamp).toLocaleString("fa-IR", {
                            timeZone: "Asia/Tehran",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
        {tab === 1 && (
          <>
            <div className="tools">
              <button
                onClick={() => {
                  edit(empty);
                  set("");
                }}
              >
                ＋ نوشتهٔ تازه
              </button>
              <input
                type="search"
                aria-label="جست‌وجوی عنوان یا دستهٔ نوشته"
                placeholder="جست‌وجوی نوشته"
                value={articleQuery}
                onChange={(event) => setArticleQuery(event.target.value)}
              />
              <select aria-label="وضعیت انتشار نوشته" value={articleStatus} onChange={(event) => setArticleStatus(event.target.value)}>
                <option value="all">همه ({fa(list.length)})</option>
                <option value="draft">پیش‌نویس ({fa(list.filter((article) => !article.published).length)})</option>
                <option value="published">منتشرشده ({fa(list.filter((article) => article.published).length)})</option>
              </select>
              <select
                aria-label="انتخاب نوشته"
                value={post.id}
                onChange={(e) =>
                  edit(list.find((a) => a.id === e.target.value) || empty)
                }
              >
                <option value="">انتخاب نوشته</option>
                {list.filter((a) =>
                  a.id === post.id ||
                  ((articleStatus === "all" || a.published === (articleStatus === "published")) &&
                    (a.title + " " + a.category).includes(articleQuery.trim())),
                ).map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title} · {a.published ? "منتشرشده" : "پیش‌نویس"}
                  </option>
                ))}
              </select>
            </div>
            <details className="panel import">
              <summary>ورود فایل Markdown از Obsidian</summary>
              <p>
                فایل md را با پوشهٔ پیوست‌ها انتخاب کن. از عنوان، دسته و تصویر
                روی جلد در ابتدای یادداشت و عکس‌های داخل متن پشتیبانی می‌شود.
                فقط عکس‌های ارجاع‌شده بارگذاری می‌شوند.
              </p>
              <label>
                یادداشت
                <input
                  type="file"
                  accept=".md"
                  onChange={(e) => file(e.target.files?.[0])}
                />
              </label>
              <label>
                پوشهٔ پیوست‌ها
                <input
                  type="file"
                  multiple
                  {...{ webkitdirectory: "" }}
                  onChange={(e) => add(Array.from(e.target.files || []))}
                />
              </label>
              <label>
                یا انتخاب عکس‌ها
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => add(Array.from(e.target.files || []))}
                />
              </label>
              <button
                className="primary"
                disabled={!md || busy}
                onClick={() => run(readNote)}
              >
                <Upload />
                ورود به ویرایشگر
              </button>
            </details>
            <div className="split">
              <div className="panel">
                <label>
                  عنوان
                  <input
                    value={post.title}
                    onChange={(e) => edit({ ...post, title: e.target.value })}
                  />
                </label>
                <label>عنوان جست‌وجو<input maxLength={100} value={post.seoTitle||""} onChange={e=>edit({...post,seoTitle:e.target.value})}/></label><label>توضیحات جست‌وجو<textarea maxLength={300} value={post.description||""} onChange={e=>edit({...post,description:e.target.value})}/></label><label>
                  دسته
                  <input
                    value={post.category}
                    onChange={(e) =>
                      edit({ ...post, category: e.target.value })
                    }
                  />
                </label>
                <label>
                  تصویر روی جلد
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f)
                        run(async () =>
                          edit({ ...post, cover: await upload(f) }),
                        );
                    }}
                  />
                </label>
                <div className="tools editor-actions">
                  {[
                    ["تیتر", "## ", ""],
                    ["پررنگ", "**", "**"],
                    ["نقل‌قول", "> ", ""],
                    ["فهرست", "- ", ""],
                  ].map(([label, before, after]) => (
                    <button
                      key={label}
                      onClick={() => {
                        const field =
                          document.querySelector<HTMLTextAreaElement>(
                            ".split textarea",
                          )!;
                        const { selectionStart: start, selectionEnd: end } =
                          field;
                        const content = post.body.slice(start, end) || label;
                        edit({
                          ...post,
                          body:
                            post.body.slice(0, start) +
                            before +
                            content +
                            after +
                            post.body.slice(end),
                        });
                        requestAnimationFrame(() => {
                          field.focus();
                          field.setSelectionRange(
                            start + before.length,
                            start + before.length + content.length,
                          );
                        });
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <label>
                  متن Markdown
                  <textarea
                    rows={16}
                    value={post.body}
                    onChange={(e) => edit({ ...post, body: e.target.value })}
                  />
                </label>
                <div className="tools">
                  <button disabled={busy} onClick={() => savePost(false)}>
                    {post.published
                      ? "بازگرداندن به پیش‌نویس"
                      : "ذخیره پیش‌نویس"}
                  </button>
                  <button
                    className="primary"
                    disabled={busy}
                    onClick={() => savePost(true)}
                  >
                    {post.published ? "به‌روزرسانی مطلب" : "انتشار مطلب"}
                  </button>
                </div>
              </div>
              <article className="panel paper-preview">
                <small>پیش‌نمایش · {post.category}</small>
                <h2>{post.title}</h2>
                {post.cover && <img src={post.cover} alt="" />}
                <Prose text={post.body} />
                {post.published && (
                  <a href={"/blog/" + post.id}>مشاهدهٔ مطلب ←</a>
                )}
              </article>
              <section className="panel editorial-search" aria-label="نمای جست‌وجوی نوشته">
                <h2>عنوان و توضیح در جست‌وجو</h2>
                <p dir="ltr">ayarst.ir/blog/{post.id || "…"}</p>
                <strong>{post.seoTitle?.trim() || post.title.trim() || "عنوان نوشته"} | استودیو عیار</strong>
                <p>{post.description?.trim() || post.body.replace(/[#*_\n]/g, " ").trim().slice(0, 155) || "توضیح کوتاه نوشته"}</p>
                <p>{post.published ? "منتشرشده" : "پیش‌نویس"} · {post.description?.trim() ? "توضیح اختصاصی دارد" : "توضیح از متن نوشته خوانده می‌شود"}</p>
              </section>
            </div>
          </>
        )}
        {tab === 2 && (
          <>
            <div className="tools">
              {buttons}
              <label>
                افزودن عکس یا ویدیو (MP4 / WebM تا ۵۱۲ مگابایت)
                <input
                  type="file"
                  accept="image/*,video/mp4,video/webm"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f)
                      run(async () =>
                        config({
                          ...cfg,
                          works: {
                            ...cfg.works,
                            [String(Date.now())]: {
                              title: f.name,
                              hidden: true,
                              featured: false,
                              ...(f.type.startsWith("video/")
                                ? { clip: (await request("clip", f)).url }
                                : { image: await upload(f) }),
                            },
                          },
                        }),
                      );
                  }}
                />
              </label>
            </div>
            <p>اثر جدید به‌صورت پیش‌نویس اضافه می‌شود. برای نمایش عمومی، «منتشر شود» را انتخاب کن و تغییرات را ذخیره کن.</p><datalist id="categories">{["نماهنگ","ویدیوی کوتاه","تدوین ویدیو","گرافیک تبلیغاتی","گرافیک مذهبی","طراحی وب"].map(c=><option key={c}>{c}</option>)}</datalist><div className="assets">
              {[
                ...Object.entries(cfg.works)
                  .filter(([id,p])=>!works.some(w=>w.id===id)&&(p.image||p.clip)).reverse()
                  .map(([id, p]) => ({ id, title: p.title, poster: p.image })),
                ...works,
              ].map((w) => {
                const info:Settings["works"][string] = cfg.works[w.id] || {
                  title: w.title,
                  hidden: false,
                  featured: false,
                };
                const update = (patch: Partial<typeof info>) =>
                  config({
                    ...cfg,
                    works: { ...cfg.works, [w.id]: { ...info, ...patch } },
                  });
                return (
                  <section className="panel" key={w.id}>
                    {info.clip ? (
                      <>
                        <video
                          style={{ width: "100%" }}
                          src={info.clip}
                          controls
                          preload="metadata"
                        />

                        <label>
                          <input
                            type="checkbox"
                            checked={!!info.short}
                            onChange={(e) =>
                              update({ short: e.target.checked })
                            }
                          />
                          ویدیوی کوتاه
                        </label>
                      </>
                    ) : (
                      (info.image||w.poster) && <img src={info.image||w.poster} alt="" />
                    )}
                    <input
                      aria-label="نام اثر"
                      value={info.title}
                      onChange={(e) => update({ title: e.target.value })}
                    />
                    <label>دستهٔ اثر<input list="categories" maxLength={60} value={info.category||""} onChange={e=>update({category:e.target.value})}/></label>
<label>توضیح پروژه<textarea maxLength={3000} value={info.description||""} onChange={e=>update({description:e.target.value})}/></label>
<label>تصویر بندانگشتی<input type="file" accept="image/*" disabled={busy} onChange={e=>{const f=e.target.files?.[0];if(f)run(async()=>update({thumbnail:await upload(f)}))}}/></label>
{info.thumbnail&&<><img src={info.thumbnail} alt="جلد"/><button onClick={()=>update({thumbnail:undefined})}>برداشتن جلد</button></>}
<div className="tools"><label><input type="checkbox" checked={info.featured}
                          onChange={(e) =>
                            update({ featured: e.target.checked })
                          }
                        />
                        شاخص
                      </label>
                      <label>
                        <input
                          type="checkbox"
                          checked={!info.hidden}
                          onChange={(e) => update({ hidden: !e.target.checked })}
                        />
                        منتشر شود
                      </label>
                    </div>{buttons}
                  </section>
                );
              })}
            </div>
            {buttons}
          </>
        )}
        {tab === 3 && (
          <>
            <div className="panel">
              <h2>صفحهٔ اصلی و ارتباط</h2>
              {(
                [
                  ["heading", "عنوان"],
                  ["subheading", "ادامهٔ عنوان"],
                  ["lead", "معرفی کوتاه"],
                  ["about", "معرفی دربارهٔ من"],
                  ["phone", "شمارهٔ تماس"],
                  ["eitaa", "شناسهٔ ایتا"],
                ] as const
              ).map(([k, t]) => (
                <label key={k}>
                  {t}
                  <input
                    value={cfg[k]}
                    onChange={(e) => config({ ...cfg, [k]: e.target.value })}
                  />
                </label>
              ))}
              <label>
                تصویر اصلی
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f)
                      run(async () =>
                        config({ ...cfg, hero: await upload(f) }),
                      );
                  }}
                />
              </label>
              {cfg.hero && (
                <button onClick={() => config({ ...cfg, hero: "" })}>
                  تصویر اولیه
                </button>
              )}
              {buttons}
            </div>
            <div className="panel">
              <h2>متن خدمات</h2>
              {services.map((s, i) => (
                <div key={s.title}>
                  <h3>{s.title}</h3>
                  {(["short", "long"] as const).map((k) => (
                    <label key={k}>
                      {k === "short" ? "موبایل" : "دسکتاپ"}
                      <input
                        value={cfg[k][i] ?? s.intro}
                        onChange={(e) => {
                          const arr = cfg[k].slice();
                          arr[i] = e.target.value;
                          config({ ...cfg, [k]: arr });
                        }}
                      />
                    </label>
                  ))}
                </div>
              ))}
              {buttons}
            </div>
          </>
        )}
      </section>
    </main>
  );
}