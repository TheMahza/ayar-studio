import { Page, ServicesList } from "@/components/ayar/studio-pages";
export const metadata = {
  title: "خدمات",
  alternates: { canonical: "/services" },
};
export default function Services() {
  return (
    <Page title="خدمات استودیو عیار">
      <ServicesList />
    </Page>
  );
}
