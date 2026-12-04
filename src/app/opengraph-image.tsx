import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";

export const alt = "استودیو عیار — تدوین نماهنگ و کارگردانی";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

let font: ArrayBuffer | null = null;
let fontTried = false;
async function getFont(): Promise<ArrayBuffer | null> {
  if (!fontTried) {
    fontTried = true;
    try {
      // next/og فقط TTF/OTF را می‌پذیرد (WOFF2 پشتیبانی نمی‌شود)
      const buf = await readFile(join(process.cwd(), "src/fonts/Ayandeh-Black.ttf"));
      font = buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
    } catch {
      /* فونت باینری در مخزن نیست — بدون آن، تصویر OG فقط با عناصر تزئینی ساخته می‌شود */
      font = null;
    }
  }
  return font;
}

/** موتور OG (satori) متنِ چندکلمه‌ای فارسی را درست نمی‌چیند؛ هر کلمه جدا رندر می‌شود */
function FaWords({ words, size, color, gap = 18 }: { words: string[]; size: number; color: string; gap?: number }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row-reverse",
        alignItems: "center",
        gap,
        fontSize: size,
        color,
      }}
    >
      {words.map((w, i) => (
        <span key={i} style={{ display: "flex" }}>
          {w}
        </span>
      ))}
    </div>
  );
}

export default async function OpenGraphImage() {
  const data = await getFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(circle at 50% 40%, #171207 0%, #030306 64%)",
          position: "relative",
        }}
      >
        {/* قاب طلایی */}
        <div
          style={{
            position: "absolute",
            top: 26,
            right: 26,
            bottom: 26,
            left: 26,
            border: "2px solid rgba(255,215,0,.30)",
            borderRadius: 28,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 42,
            right: 42,
            bottom: 42,
            left: 42,
            border: "1px solid rgba(255,215,0,.12)",
            borderRadius: 20,
            display: "flex",
          }}
        />

        {/* خط تزئینی بالا */}
        <div
          style={{
            position: "absolute",
            top: 110,
            width: 320,
            height: 2,
            background: "linear-gradient(90deg, transparent, rgba(255,215,0,.8), transparent)",
            display: "flex",
          }}
        />

        {data && (
          <>
            <FaWords words={["استودیو", "عیار"]} size={34} color="rgba(255,215,0,.75)" />

            <div
              style={{
                marginTop: 18,
                fontSize: 172,
                fontWeight: 900,
                background: "linear-gradient(135deg, #ffe08a 0%, #ffd700 45%, #c8860b 100%)",
                backgroundClip: "text",
                color: "transparent",
                display: "flex",
              }}
            >
              عیار
            </div>

            <div style={{ marginTop: 30, display: "flex" }}>
              <FaWords words={["تدوین", "نماهنگ", "و", "کارگردانی"]} size={48} color="#eeeef0" gap={22} />
            </div>

            <div style={{ marginTop: 16, display: "flex" }}>
              <FaWords words={["خلق", "تصویر", "ماندگار"]} size={30} color="#8888a0" gap={14} />
            </div>
          </>
        )}

        {/* خط تزئینی پایین */}
        <div
          style={{
            position: "absolute",
            bottom: 110,
            width: 320,
            height: 2,
            background: "linear-gradient(90deg, transparent, rgba(255,215,0,.8), transparent)",
            display: "flex",
          }}
        />
      </div>
    ),
    {
      ...size,
      ...(data ? { fonts: [{ name: "Ayandeh", data, weight: 900, style: "normal" }] } : {}),
    },
  );
}
