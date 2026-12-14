import { Page, JournalLinks } from "@/components/ayar/studio-pages";
export const metadata = {
  title: "بلاگ عیار",
  alternates: { canonical: "/blog" },
};
export default function Journal() {
  return (
    <Page title="بلاگ عیار">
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
