"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ayar/reveal";
import { ClipboardList, Clock, Send, Phone, ShieldCheck, RefreshCw } from "lucide-react";

/**
 * OrderCard — ثبت سفارش گیمیفای‌شده (order.php + initOrderSteps)
 * مراحل خودکار هر ۲.۲ ثانیه + روش‌های تماس (ایتا/تلفن) + تضمین‌ها.
 */
export function OrderCard() {
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setCur((c) => (c + 1) % 3), 2200);
    return () => clearInterval(iv);
  }, []);

  const steps = [
    { num: "۱", label: "تماس اولیه" },
    { num: "۲", label: "بررسی پروژه" },
    { num: "۳", label: "اجرا و تحویل" },
  ];

  return (
    <Reveal className="order-card">
      <div className="order-steps">
        {steps.map((s, i) => (
          <div key={s.num} style={{ display: "contents" }}>
            <div className={`os-item${i === cur % 3 ? " active" : ""}${i < cur % 3 ? " done" : ""}`}>
              <div className="os-num">{s.num}</div>
              <span>{s.label}</span>
            </div>
            {i < steps.length - 1 && <div className="os-line" />}
          </div>
        ))}
      </div>

      <div className="order-icon">
        <ClipboardList aria-hidden />
        <div className="order-icon-ring" />
      </div>
      <div className="order-title">ثبت سفارش</div>
      <p className="order-subtitle">از راه‌های زیر با ما در تماس باشید</p>

      <div className="order-method">
        <div className="method-info">
          { }
          <img src="/uploads/icon-eitaa.png" alt="ایتا" className="social-icon" />
          <span>MahzaAdmin@</span>
        </div>
        <a
          href="https://eitaa.com/mahzaadmin"
          target="_blank"
          rel="noopener noreferrer"
          className="action-btn"
        >
          <Send size={12} aria-hidden /> ارسال پیام
        </a>
      </div>

      <div className="order-method">
        <div className="method-info">
          <Phone size={18} aria-hidden />
          <span className="phone-number-text">۰۹۹۴۲۸۹۹۱۶۵</span>
        </div>
        <a href="tel:09942899165" className="action-btn">
          <Phone size={12} aria-hidden /> تماس بگیرید
        </a>
      </div>

      <div className="note">
        <Clock size={12} aria-hidden />
        پاسخگویی: شنبه تا پنجشنبه ۱۰ تا ۱۹
      </div>

      <div className="order-guarantees">
        <div className="og-item">
          <ShieldCheck size={12} aria-hidden />
          <span>تضمین کیفیت</span>
        </div>
        <div className="og-item">
          <Clock size={12} aria-hidden />
          <span>تحویل به موقع</span>
        </div>
        <div className="og-item">
          <RefreshCw size={12} aria-hidden />
          <span>ویرایش رایگان</span>
        </div>
      </div>
    </Reveal>
  );
}
