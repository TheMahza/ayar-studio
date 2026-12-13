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
  async redirects() {
    return [
      /* «موشن‌گرافیک» در «تدوین ویدیو» ادغام شده است */
      {
        source: "/services/motion",
        destination: "/services/video-editing",
        statusCode: 301,
      },
      /* مسیرهای عمومی سایت PHP قبلی. Apache این آدرس‌ها را پیش از رسیدن به این
         برنامه به category.php، item.php و gallery.php بازنویسی می‌کند */
      {
        source: "/category.php",
        has: [{ type: "query", key: "slug", value: "video-editing" }],
        destination: "/services/video-editing",
        statusCode: 301,
      },
      {
        source: "/category.php",
        has: [{ type: "query", key: "slug", value: "short-video-editing" }],
        destination: "/services/video-editing",
        statusCode: 301,
      },
      {
        source: "/category.php",
        has: [{ type: "query", key: "slug", value: "logo-design" }],
        destination: "/services/graphic",
        statusCode: 301,
      },
      { source: "/category.php", destination: "/services", statusCode: 301 },
      { source: "/item.php", destination: "/portfolio", statusCode: 301 },
      { source: "/gallery.php", destination: "/portfolio", statusCode: 301 },
      { source: "/about.php", destination: "/about", statusCode: 301 },
      { source: "/order.php", destination: "/order", statusCode: 301 },
      { source: "/reels/index.php", destination: "/portfolio", statusCode: 301 },
      { source: "/admin/studio.php", destination: "/owner", statusCode: 301 },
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
      /* Apache این سه مسیر قدیمی را به *.php بازنویسی می‌کند؛ rewrite داخلی‌اند
         چون ۳۰۱ به همان آدرس، حلقه می‌سازد */
      beforeFiles: [
        { source: "/portfolio.php", destination: "/portfolio" },
        { source: "/nemahang.php", destination: "/nemahang" },
        { source: "/sitemap.php", destination: "/sitemap.xml" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
