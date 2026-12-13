import { Questions } from "@/components/ayar/studio-pages";
import { Phone, Send } from "lucide-react";
export const metadata = {
  title: "ثبت سفارش",
  alternates: { canonical: "/order" },
};
export default function Order() {
  return (
    <main id="main" className="studio-wrap studio-page">
      <div className="feature contact">
        <div>
          <a href="/process" className="rubric">
            فرایند همکاری
          </a>
          <h1>از پروژه‌ات بگو</h1>
          <p>
            موضوع کار و تاریخی که در نظر داری رو بگو. اگر نمونه‌ای دیدی که به
            سلیقه‌ات نزدیکه، لینک اون رو هم توی ایتا بفرست.
          </p>
          <div className="paths">
            <a className="gold-link" href="https://eitaa.com/mahzaadmin">
              <Send size={18} />
              پیام در ایتا
            </a>
            <a href="tel:09942899165">
              <Phone size={18} />
              <bdi dir="ltr">۰۹۹۴ ۲۸۹ ۹۱۶۵</bdi>
            </a>
          </div>
        </div>
      </div>
      <Questions />
    </main>
  );
}
