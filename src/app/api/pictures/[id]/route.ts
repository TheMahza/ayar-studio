import { db, articles, settings, allowed } from "@/lib/desk";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const url = "/api/pictures/" + id;
  const cfg = settings();
  const visible =
    cfg.hero === url ||
    Object.values(cfg.works).some((w) => !w.hidden && (w.image === url || w.thumbnail === url)) ||
    articles().some((a) => a.cover === url || a.body.includes(url));
  if (!visible && !(await allowed()))
    return new Response(null, { status: 404 });
  const row = db().prepare("SELECT data FROM pictures WHERE id=?").get(id);
  return row
    ? new Response(new Uint8Array(row.data as Uint8Array), {
        headers: {
          "Content-Type": "image/webp",
          "X-Content-Type-Options": "nosniff",
          "Cache-Control": "private,no-store",
        },
      })
    : new Response(null, { status: 404 });
}
