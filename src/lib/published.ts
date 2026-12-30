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
