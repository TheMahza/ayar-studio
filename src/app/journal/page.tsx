import { Page, JournalLinks } from "@/components/ayar/studio-pages";
export const metadata = {
  title: "مجلهٔ استودیو عیار",
  alternates: { canonical: "/journal" },
};
export default function Journal() {
  return (
    <Page title="مجلهٔ استودیو عیار">
      <p>
        یادداشت‌های محمدحنان زارع دربارهٔ آغاز عیار و کارهایی که در استودیو انجام
        می‌دهیم.
      </p>
      <JournalLinks all />
      <nav className="next-paths">
        <a href="/about">دربارهٔ نویسنده ←</a>
        <a href="/">بازگشت به خانه ←</a>
      </nav>
    </Page>
  );
}
