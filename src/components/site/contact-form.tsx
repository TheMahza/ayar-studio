"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

/** فرم همکاری — ذخیره در دیتابیس از طریق /api/contact */
export function ContactForm() {
  const [pending, setPending] = useState(false);
  const { toast } = useToast();

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setPending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          contact: data.get("contact"),
          message: data.get("message"),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) throw new Error(json.error || "خطا در ارسال");
      toast({
        title: "پیامت رسید",
        description: "زیر ۸ ساعت از همون راهی که گفتی جواب می‌دهم.",
      });
      form.reset();
    } catch (err) {
      toast({
        title: "پیام ارسال نشد",
        description: err instanceof Error ? err.message : "اتصال را چک کن و دوباره تلاش کن.",
        variant: "destructive",
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full overflow-hidden rounded-[30px] border border-line bg-[rgba(16,16,26,.8)] p-6 shadow-[0_8px_40px_rgba(0,0,0,.55)] backdrop-blur-xl sm:p-8"
    >
      {/* خط طلایی بالای کارت — همان order-card */}
      <span className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(255,215,0,.3)] to-transparent" />

      <div className="mb-6 flex items-center justify-center gap-3">
        <span className="bdot-pulse inline-block size-1.5 rounded-full bg-gold" aria-hidden />
        <span className="text-xs tracking-[0.15em] text-[#b0975a]">فرم شروع قصه — استودیو عیار</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2 text-right">
          <label htmlFor="c-name" className="block text-xs text-muted2">
            نام
          </label>
          <Input
            id="c-name"
            name="name"
            required
            minLength={2}
            placeholder="نام شما"
            className="rounded-2xl border-line bg-[rgba(0,0,0,.3)] text-[#eeeef0] placeholder:text-dim focus-visible:border-[rgba(255,215,0,.5)] focus-visible:ring-gold/30"
          />
        </div>
        <div className="space-y-2 text-right">
          <label htmlFor="c-contact" className="block text-xs text-muted2">
            ایمیل یا آیدی تلگرام
          </label>
          <Input
            id="c-contact"
            name="contact"
            required
            minLength={3}
            placeholder="مثلاً @username یا ایمیل"
            className="rounded-2xl border-line bg-[rgba(0,0,0,.3)] text-[#eeeef0] placeholder:text-dim focus-visible:border-[rgba(255,215,0,.5)] focus-visible:ring-gold/30"
          />
        </div>
      </div>

      <div className="mt-5 space-y-2 text-right">
        <label htmlFor="c-msg" className="block text-xs text-muted2">
          قصه‌ات را بگو
        </label>
        <Textarea
          id="c-msg"
          name="message"
          required
          minLength={5}
          rows={4}
          placeholder="چه می‌سازی؟ نماهنگ، تدوین، پوستر یا هر ایده‌ی دیگری… هر چه بنویسی، فقط اینجا می‌ماند."
          className="resize-none rounded-2xl border-line bg-[rgba(0,0,0,.3)] text-[#eeeef0] placeholder:text-dim focus-visible:border-[rgba(255,215,0,.5)] focus-visible:ring-gold/30"
        />
      </div>

      <div className="mt-6 flex justify-center">
        <Button
          type="submit"
          disabled={pending}
          className="ctap-pulse relative gap-2 overflow-hidden rounded-full bg-gradient-to-br from-[#ffd700] to-[#ffaa00] font-bold text-black shadow-[0_0_0_1px_rgba(255,215,0,.4),0_6px_32px_rgba(255,165,0,.32)] hover:-translate-y-1 hover:scale-[1.03] hover:shadow-[0_12px_48px_rgba(255,165,0,.48)] disabled:pointer-events-none disabled:opacity-50"
        >
          <span className="ctashine" aria-hidden />
          {pending ? <Send className="size-4" /> : <MessageCircle className="size-4" />}
          {pending ? "در حال ارسال…" : "قصه‌ات را بفرست"}
        </Button>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-3">
        {["پاسخ زیر ۸ ساعت", "گفت‌وگوی اول رایگان", "قیمتِ شفاف و قطعی"].map((g) => (
          <span
            key={g}
            className="flex items-center gap-1.5 rounded-full border border-[rgba(255,215,0,.1)] bg-[rgba(255,215,0,.04)] px-3 py-1.5 text-[0.78rem] text-muted2"
          >
            <i className="size-1.5 rounded-full bg-gold" aria-hidden />
            {g}
          </span>
        ))}
      </div>
    </motion.form>
  );
}
