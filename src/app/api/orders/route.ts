import {randomBytes} from "node:crypto";
import {briefs} from "@/lib/brief";
import {sameSite,db,digest,quota} from "@/lib/desk";
export async function POST(req:Request){
 const fail=(status=400)=>Response.json({ok:false},{status});
 if(!sameSite(req))return fail(403);
 const size=Number(req.headers.get("content-length"));
 if(!size||size>40000)return fail(413);
 const data=await req.formData().catch(()=>null);
 if(!data||data.get("website"))return fail();
 const field=(k:string)=>typeof data.get(k)==="string"?String(data.get(k)).trim():"";
 const phone=field("phone").replace(/[۰-۹٠-٩]/g,d=>String(d.charCodeAt(0)%16)).replace(/[\s-]/g,"").replace(/^(?:\+98|0098)/,"0");
 const name=field("name"),topic=field("topic"),date=field("date"),kind=field("kind"),details=field("details"),service=field("service");
 const model=briefs.find(b=>b.slug===service);
 if(!model?.choices.includes(kind)||!/^09\d{9}$/.test(phone)||name.length<2||name.length>80||!topic||topic.length>160||details.length<3||details.length>3000||date.length>80)return fail();
 if(!quota("orders",50,60000)||!quota("phone:"+digest(phone),5,900000))return fail(429);
 const id=randomBytes(8).toString("hex");
 db().prepare("INSERT INTO orders(id,created,body) VALUES(?,?,?)").run(id,Date.now(),JSON.stringify({name,phone,service,kind,details,date,topic}));
 return Response.json({id},{status:201});
}