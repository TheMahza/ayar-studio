import { NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2, "نام خیلی کوتاه است").max(80),
  contact: z.string().trim().min(3, "راه ارتباطی معتبر نیست").max(120),
  message: z.string().trim().min(5, "پیام خیلی کوتاه است").max(2000),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const msg = parsed.error.issues[0]?.message ?? "اطلاعات فرم نامعتبر است";
      return NextResponse.json({ ok: false, error: msg }, { status: 400 });
    }
    await db.contactMessage.create({ data: parsed.data });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "خطای سرور — بعداً دوباره تلاش کنید" },
      { status: 500 },
    );
  }
}
