export const briefs=[
{slug:"video-editing", title:"تدوین ویدیو",choices:["ویدیوی کوتاه","ویدیوی بلند","موشن‌گرافیک"],question:"چقدر راش داری و زمان خروجی چقدر باشه؟"},
{slug:"music-video", title:"ساخت نماهنگ",choices:["اجرای گروه","روایی","ترکیبی"],question:"قطعه و شعر در چه مرحله‌ای هستن؟ محل ضبط رو هم بنویس."},
{slug:"graphic", title:"طراحی گرافیک",choices:["طرح تبلیغاتی","طرح مذهبی"],question:"طرح کجا دیده می‌شه و چه ابعادی داره؟"},
{slug:"web-design",title:"طراحی و توسعهٔ وب‌سایت",choices:["معرفی و نمونه‌کار","فروشگاهی","سایت محتوایی","سفارشی"],question:"چه صفحه‌ها و امکاناتی لازم داری؟"}
];
export const statuses={new:"تازه",contact:"در حال گفت‌وگو",accepted:"در حال انجام",done:"تحویل‌شده",closed:"بایگانی"};
export type Order={id:string;created:number;status:keyof typeof statuses;note:string;body:{name:string;phone:string;service:string;kind:string;details:string;date:string;topic:string}};
