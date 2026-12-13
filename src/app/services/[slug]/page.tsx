import { notFound } from "next/navigation";
import { Page, ServicesList } from "@/components/ayar/studio-pages";
import { services } from "@/lib/studio-content";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  return {
    title: service?.title,
    description: service?.intro,
    alternates: { canonical: "/services/" + slug },
  };
}
export default async function Service({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const music = slug === "music-video",
    web = slug === "web-design";
  return (
    <Page title={service.title}>
      <div className={"feature " + slug}>
        <div>
          <p>{service.intro}</p>
          <h2>برای شروع چه بفرستم؟</h2>
          <p>{service.inputs}</p>
          <a
            className="gold-link"
            href={web ? "/order" : music ? "/nemahang" : "/portfolio"}
          >
            {web
              ? "صحبت دربارهٔ سایت"
              : music
                ? "دیدن نماهنگ‌ها"
                : "دیدن نمونه‌کارها"}{" "}
            ←
          </a>
        </div>
      </div>
      <nav className="paths">
        <a href="/process">فرایند همکاری ←</a>
        <a href={music ? "/order/music-video" : "/order"}>
          درخواست {service.title} ←
        </a>
      </nav>
      <ServicesList />
    </Page>
  );
}
