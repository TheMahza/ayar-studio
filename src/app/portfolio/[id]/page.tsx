import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ITEMS, catName, findItem } from "@/data/ayar";
import { ItemView } from "@/components/ayar/item-view";

/** صفحه‌ی جزئیات نمونه کار (item.php) */
export function generateStaticParams() {
  return ITEMS.map((i) => ({ id: String(i.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = findItem(Number(id));
  if (!item) return { title: "نمونه کار" };
  return {
    title: item.title,
    alternates: { canonical: `/portfolio/${id}` },
  };
}

export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = findItem(Number(id));
  if (!item) notFound();

  return (
    <ItemView
      item={{
        id: item.id,
        title: item.title,
        category: item.category,
        categoryName: catName(item.category),
        mediaType: item.mediaType,
        mediaUrl: item.mediaUrl,
        driveUrl: item.driveUrl,
        description: item.description,
      }}
    />
  );
}
