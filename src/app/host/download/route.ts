import { allowed } from '@/lib/desk';
import { published, accessRule, checkGrant } from '@/lib/published';
import { open } from 'node:fs/promises';
import { basename } from 'node:path';
import { Readable } from 'node:stream';
import { NextRequest } from 'next/server';
export const dynamic='force-dynamic';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'};
const missing=()=>new Response('فایل در دسترس نیست',{status:404,headers});
async function send(req:NextRequest){
 const path=req.nextUrl.searchParams.get('file');
 if(!path)return missing();
 let handle;
 try{
   handle=await open(await published(path),'r');
   const stat=await handle.stat(); if(!stat.isFile())return missing();
   const rule=await accessRule(path);
   const ownerRequest=req.method==='GET' && req.nextUrl.searchParams.get('owner')==='1' && await allowed();
   if(rule.mode!=='public'&&!ownerRequest){
     if(!['people','password'].includes(rule.mode))return missing();
     const form=req.method==='POST'&&Number(req.headers.get('content-length'))<4096?await req.formData():null;
     const label=rule.mode==='people'?String(form?.get('label')||'').trim():'';
     if(!form||!await checkGrant(rule,label,String(form.get('secret')||''))){
       return new Response(null,{status:303,headers:{...headers,Location:'/host?file='+encodeURIComponent(path)+(form?'&invalid=1':'')}});
     }
   }
   const name=encodeURIComponent(basename(path)).replace(/'/g,'%27');
   const stream=Readable.toWeb(handle.createReadStream()) as ReadableStream<Uint8Array>;
   handle=undefined;
   return new Response(stream,{headers:{...headers,'Content-Type':'application/octet-stream','Content-Length':String(stat.size),'Content-Disposition':"attachment; filename*=UTF-8''"+name}});
 }catch{return missing()}finally{await handle?.close()}
}
export const GET=send;
export const POST=send;
