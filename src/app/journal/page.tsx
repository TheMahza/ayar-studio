import { Page, JournalLinks } from "@/components/ayar/studio-pages";
export const metadata = {
  title: "مجلهٔ عیار",
  alternates: { canonical: "/journal" },
};
export default function Journal() {
  return (
    <Page title="مجلهٔ عیار">
      <JournalLinks />
      <a className="studio-button" href="https://ayarst.ir/blog/">
        ورود به وبلاگ عیار ←
      </a>
    </Page>
  );
}
