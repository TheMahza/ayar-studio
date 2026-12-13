import { articles } from "@/lib/desk";
import { notFound } from "next/navigation";
import { Prose } from "@/components/ayar/prose";
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const slug = decodeURIComponent((await params).slug);
  return {
    title: articles().find((a) => a.id === slug)?.title,
    alternates: { canonical: "/journal/" + slug },
  };
}
export default async function Article({ params }: Props) {
  const list = articles(),
    slug = decodeURIComponent((await params).slug),
    post = list.find((a) => a.id === slug);
  if (!post) notFound();
  const next = list[(list.indexOf(post) + 1) % list.length];
  return (
    <main className="studio-wrap studio-page article-view" id="main">
      <nav className="paths">
        <a href="/journal">بازگشت به مجله ←</a>
        <a href="/">خانه</a>
      </nav>
      <article>
        <span className="rubric">{post.category}</span>
        <h1>{post.title}</h1>
        <a href="/about">محمدحنان زارع</a>
        {post.cover && <img src={post.cover} alt="" />}
        <Prose text={post.body} />
      </article>
      <nav className="next-paths">
        <a href="/journal">فهرست مطالب</a>
        {next !== post && <a href={"/journal/" + next.id}>{next.title} ←</a>}
      </nav>
    </main>
  );
}
