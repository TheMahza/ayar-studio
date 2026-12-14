import { allowed, articles, settings, stats, orders } from "@/lib/desk";
import { sourceWorks, services } from "@/lib/studio-content";
import { Console, Login } from "./console";
import "./owner.css";
export const metadata = {
  title: "مدیریت عیار",
  robots: { index: false, follow: false },
};
export default async function Owner() {
  if (!(await allowed())) return <Login />;
  return (
    <Console
      settings={settings()} orders={orders()}
      posts={articles(true)}
      visits={stats()}
      services={services}
      works={(await sourceWorks()).map(({ id, title, poster }) => ({
        id,
        title,
        poster,
      }))}
    />
  );
}
