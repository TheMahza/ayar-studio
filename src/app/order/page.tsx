import type { Metadata } from "next";
import { OrderCard } from "@/components/ayar/order-card";

/** صفحه‌ی ثبت سفارش — بازسازی وفادارِ order.php */
export const metadata: Metadata = {
  title: "ثبت سفارش",
  alternates: { canonical: "/order" },
};

export default function OrderPage() {
  return (
    <>
      <div className="page-hero-banner phb-sm">
        <div className="phb-orb phb-o1" />
        <div className="phb-grid" />
        <div className="container phb-inner">
          <div className="phb-badge">
            <span className="bdot" />
            ثبت سفارش
          </div>
          <h1 className="phb-title">
            شروع پروژه با <span className="gold-grad">عیار</span>
          </h1>
        </div>
      </div>

      <main className="container">
        <div className="order-container">
          <OrderCard />
        </div>
      </main>
    </>
  );
}
