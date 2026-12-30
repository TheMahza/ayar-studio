import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.AYAR_STANDALONE === "1" ? "standalone" : undefined,
  serverExternalPackages:["@node-rs/argon2"],skipTrailingSlashRedirect:true,
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  async headers() {
    return [
      {source:"/:path*",headers:[{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},{key:"Content-Security-Policy",value:"frame-ancestors 'none'; base-uri 'self'; object-src 'none'"}]},
      {
        source: "/cinema/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },
  async redirects() {
    return [
      ...["series","graph","archive","tags","popular","contact","rss.xml","admin"].map(name=>({source:"/blog/"+name,destination:"https://blog.ayarst.ir/"+name,permanent:false})),
      ...["game","stack","chat","AyarChat","QR","mother.html"].map(name=>({source:"/"+name+"/:path*",destination:"/",permanent:true})),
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
      {source:"/item.php",has:[{type:"query",key:"id",value:"(?<work>[0-9]+)"}],destination:"/portfolio/:work",permanent:true},
      { source: "/item.php", destination: "/portfolio", statusCode: 301 },
      { source: "/gallery.php", destination: "/portfolio", statusCode: 301 },
      { source: "/about.php", destination: "/about", statusCode: 301 },
      { source: "/order.php", destination: "/order", statusCode: 301 },
      { source: "/reels/index.php", destination: "/portfolio", statusCode: 301 },
      ...Object.entries({
        "/portfolio.php": "/portfolio",
        "/nemahang.php": "/nemahang",
        "/sitemap.php": "/sitemap.xml",
        "/index.php": "/",
        "/blog.php": "/blog",
        "/blog/post/about": "/blog/studio",
        "/blog/about": "/blog/studio",
        [encodeURI("/blog/post/استودیو-عیار-چگونه-ایجاد-شد")]: "/blog/origin",
        [encodeURI("/blog/استودیو-عیار-چگونه-ایجاد-شد")]: "/blog/origin",
        "/journal/:path*": "/blog/:path*",
        "/gallery/:path*": "/portfolio",
        "/services/music-video": "/services/video-editing/music-video",
        "/services/filming": "/services/video-editing",
        "/logo-design": "/services/graphic",
        "/mazhabi-design": "/services/graphic",
        "/religious-design": "/services/graphic",
        "/ad-design": "/services/graphic",
        "/advertising-design": "/services/graphic",
        "/video-editing": "/services/video-editing",
        "/short-video": "/services/video-editing",
        "/short-video-editing": "/services/video-editing",
        "/reels": "/portfolio",
      }).map(([source, destination]) => ({ source, destination, permanent: true })),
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
      beforeFiles:[],fallback: [],
    };
  },
};

export default nextConfig;
