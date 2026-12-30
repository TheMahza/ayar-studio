import { contents } from "@/lib/published";
import { Download, Folder } from "lucide-react";
import { notFound } from "next/navigation";
export const metadata={title:"مرکز دانلود عیار"};
export default async function Host({searchParams}:{searchParams:Promise<{folder?:string}>}) {
  const {folder=""}=await searchParams;
  if(typeof folder!=="string") notFound();
  const items=await contents(folder).catch(e=>{
    if(!folder && e.code==="ENOENT") return [];
    if(e.code && !["ENOENT","ENOTDIR"].includes(e.code)) throw e;
    notFound();
  });
  return <main dir="rtl" style={{maxWidth:820,margin:"auto",padding:"120px 24px",minHeight:"80vh"}}>
    <a href="/">استودیو عیار ←</a>
    <h1 style={{fontSize:"clamp(30px,5vw,54px)",margin:"24px 0"}}>مرکز دانلود</h1>
    {folder && <p><a href="/host">همهٔ فایل‌ها</a> / <bdi>{folder}</bdi></p>}
    {!items.length && <p>هنوز فایلی در این پوشه منتشر نشده است.</p>}
    {items.map(i=>{
      const path=encodeURIComponent(folder?folder+"/"+i.name:i.name);
      return <a key={i.name} style={{display:"flex",alignItems:"center",gap:14,borderBottom:"1px solid #8886",padding:"20px 0"}} href={i.isDirectory()?"/host?folder="+path:"/host/download?file="+path}>
        {i.isDirectory()?<Folder/>:<Download/>}<bdi style={{flex:1,overflowWrap:"anywhere"}}>{i.name}</bdi>
        <span>{i.isDirectory()?"باز کردن":"دانلود"}</span></a>
    })}
  </main>
}
