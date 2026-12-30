import { join } from "node:path";
import { homedir } from "node:os";
import { lstat, readdir } from "node:fs/promises";

export const vault = join(process.env.AYAR_DATA_DIR || join(homedir(), ".ayar-local"), "published-files");
export function validPart(name:string) {
  return !!name && !name.startsWith(".") && !/[\\/\x00-\x1f:]/.test(name) && name.length <= 180;
}
export async function published(path:string) {
  let target = vault;
  for (const part of path ? path.split("/") : []) {
    if (!validPart(part)) throw new Error("invalid path");
    target = join(target, part);
    if ((await lstat(target)).isSymbolicLink()) throw new Error("invalid path");
  }
  return target;
}
export async function contents(path:string) {
  const folder = await published(path);
  const items = await readdir(folder, {withFileTypes:true});
  return items.filter(i=>validPart(i.name) && (i.isFile() || i.isDirectory()))
    .sort((a,b)=>Number(b.isDirectory())-Number(a.isDirectory()) || a.name.localeCompare(b.name,"fa"));
}
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { promisify } from 'node:util';
const derive=promisify(scrypt);
const folder=join(vault,'.access');
const policyPath=(path:string)=>join(folder, createHash('sha256').update(path).digest('hex'));
type Grant={label:string,salt:string,hash:string};
type Rule={mode:'public'|'private'|'password'|'people',grants:Grant[]};
export async function accessRule(path:string):Promise<Rule>{
  try { return JSON.parse(await readFile(policyPath(path),'utf8')) as Rule }
  catch(e){if((e as NodeJS.ErrnoException).code==='ENOENT') return {mode:'public',grants:[]};throw e}
}
export async function setRule(path:string,r:Rule){
  await mkdir(folder,{recursive:true,mode:0o700});
  const name=policyPath(path),tmp=name+'.'+randomBytes(12).toString('hex');
  await writeFile(tmp,JSON.stringify(r),{mode:0o600,flag:'wx'});await rename(tmp,name);
}
export async function grant(label:string,secret:string){
  if(typeof secret!=='string'||secret.length<10||secret.length>200)throw Error('invalid secret');
  const salt=randomBytes(16).toString('hex');
  return {label,salt,hash:(await derive(secret,salt,32) as Buffer).toString('hex')};
}
let running=0;
export async function checkGrant(r:Rule,label:string,secret:string){
  const item=r.grants.find(g=>g.label===label);
  if(!item||secret.length>200||running>=3)return false;
  running++;
  try{return timingSafeEqual(Buffer.from(item.hash,'hex'),await derive(secret,item.salt,32) as Buffer)}finally{running--}
}
