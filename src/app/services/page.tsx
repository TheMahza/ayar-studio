import { Page, ServicesList } from "@/components/ayar/studio-pages";
export const metadata = {
  title: "خدمات تدوین ویدیو، طراحی گرافیک و طراحی وب‌سایت",
  description: "خدمات استودیو عیار در تدوین ویدیو و ساخت نماهنگ، طراحی گرافیک تبلیغاتی و مذهبی و طراحی و توسعهٔ وب‌سایت فارسی.",
  alternates: { canonical: "/services" },
};
export default function Services() {
  return (
    <Page title="خدمات استودیو عیار">
      <ServicesList />
    </Page>
  );
}
