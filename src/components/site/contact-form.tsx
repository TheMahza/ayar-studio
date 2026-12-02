"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Magnetic } from "./magnetic";

/** فرم همکاری — ذخیره در دیتابیس از طریق /api/contact */
export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState(false);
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
        title: "پیام ثبت شد",
        description: "به‌زودی از راه انتخابی‌تان پاسخ می‌دهم.",
      });
      form.reset();
      setDone(true);
    } catch (err) {
      toast({
        title: "ارسال نشد",
        description: err instanceof Error ? err.message : "دوباره تلاش کنید.",
        variant: "destructive",
      });
    } finally {
      setPending(false);
    }
  };

  return (
    <motion.form
      onSubmit={onSubmit}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease: [0.16, 0.84, 0.32, 1] }}
      className="panel mx-auto w-full max-w-xl space-y-5 border border-line bg-gradient-to-bl from-brass/[0.04] to-transparent p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <span className="rec-dot inline-block size-2 rounded-full bg-ember" aria-hidden />
        <span className="text-[0.7rem] tracking-[0.25em] text-brass-dim">فرم همکاری — استودیو عیار</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="c-name" className="block text-xs text-paper-dim">
            نام
          </label>
          <Input
            id="c-name"
            name="name"
            required
            minLength={2}
            placeholder="نام شما"
            className="rounded-none border-line bg-transparent text-paper placeholder:text-slate focus-visible:border-brass focus-visible:ring-brass/30"
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="c-contact" className="block text-xs text-paper-dim">
            ایمیل یا آیدی تلگرام
          </label>
          <Input
            id="c-contact"
            name="contact"
            required
            minLength={3}
            placeholder="example@mail.com"
            className="rounded-none border-line bg-transparent text-paper placeholder:text-slate focus-visible:border-brass focus-visible:ring-brass/30"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="c-msg" className="block text-xs text-paper-dim">
          درباره‌ی همکاری
        </label>
        <Textarea
          id="c-msg"
          name="message"
          required
          minLength={5}
          rows={4}
          placeholder="نماهنگ، تدوین، هویت بصری، یا هر ایده‌ی دیگری…"
          className="resize-none rounded-none border-line bg-transparent text-paper placeholder:text-slate focus-visible:border-brass focus-visible:ring-brass/30"
        />
      </div>

      <Magnetic className="w-fit" strength={0.25}>
        <Button
          type="submit"
          disabled={pending}
          className="rounded-full border border-brass bg-transparent px-8 text-paper hover:bg-brass hover:text-ink disabled:opacity-50"
        >
          {pending ? "در حال ارسال…" : done ? "پیام جدید" : "ارسال پیام"}
        </Button>
      </Magnetic>
    </motion.form>
  );
}
