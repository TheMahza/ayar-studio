import {Schema} from "@/lib/schema";
import { articles } from "@/lib/desk";
import { notFound } from "next/navigation";
import { Prose } from "@/components/ayar/prose";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const p=articles().find(a=>a.id===slug);if(!p)notFound();const title=p.seoTitle||p.title,description=p.description||p.body.replace(/[#*_\n]/g," ").slice(0,155);return {title,description,openGraph:{title,description,type:"article",url:"/blog/"+slug,images:p.cover?[p.cover]:[]},
    alternates: { canonical: "/blog/" + slug },
  };
}
export default async function Article({ params }: Props) {
  const list = articles(),
    slug = (await params).slug,
    post = list.find((a) => a.id === slug);
  if (!post) notFound();
  const next = list[(list.indexOf(post) + 1) % list.length];
  return (
    <main className="studio-wrap studio-page article-view" id="main">
      <nav className="paths">
        <a href="/blog">بازگشت به بلاگ عیار ←</a>
        <a href="/">خانه</a>
      </nav>
      <Schema data={{"@type":"BlogPosting",headline:post.title,url:"https://ayarst.ir/blog/"+slug,description:post.description||undefined,image:post.cover?new URL(post.cover,"https://ayarst.ir").href:undefined,author:{"@id":"https://ayarst.ir/#mohammadhanan-zare"}}}/><article>
        <span className="rubric">{post.category}</span>
        <h1>{post.title}</h1>
        <a href="/about">محمدحنان زارع</a>
        {post.cover && <img src={post.cover} alt="" />}
        <Prose text={post.body} />
      </article>
      <nav className="next-paths">
        <a href="/blog">فهرست مطالب</a>
        {next !== post && <a href={"/blog/" + next.id}>{next.title} ←</a>}
      </nav>
    </main>
  );
}
