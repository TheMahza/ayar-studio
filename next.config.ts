import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.AYAR_STANDALONE === "1" ? "standalone" : undefined,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async headers() {
    return [
      {
        source: "/cinema/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
  async rewrites() {
    return {
      /* /uploads/* — ابتدا فایل استاتیک (مثل public/uploads که در build بازسازی
         می‌شود) سرو می‌شود؛ فقط مسیرهای غایب به لایه‌ی آپلودی‌ها می‌روند
         (UPLOADS_DIR هاست یا public/uploads یا fallback به public/images) */
      afterFiles: [
        { source: "/uploads/:path*", destination: "/api/uploads/:path*" },
      ],
      beforeFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
