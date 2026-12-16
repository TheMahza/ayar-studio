import { spawn } from "node:child_process";
import { existsSync, readFileSync, readlinkSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { basename, join } from "node:path";
import { allowed, quota, sameSite } from "@/lib/desk";

const home = homedir();
const state = join(home, ".ayar-deploy", "production");
const runner = join(process.cwd(), "scripts", "cpanel-owner-deploy.sh");
const statusPath = join(state, "owner-deploy.status");
const json = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

function enabled() {
  return process.platform === "linux" &&
    existsSync(join(state, "manual-enabled")) &&
    existsSync(join(state, "cpanel-production.sh")) &&
    existsSync(runner);
}

function deploymentStatus() {
  try {
    const status = readFileSync(statusPath, "utf8").trim();
    if (status === "complete" || status === "failed") return status;
    if (status === "running") {
      return Date.now() - statSync(statusPath).mtimeMs < 15 * 60_000
        ? "running"
        : "interrupted";
    }
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  return "idle";
}

export async function GET() {
  if (!(await allowed())) return json({}, 403);
  if (!enabled()) return json({ status: "unavailable" });
  let version = "";
  try {
    const release = basename(readlinkSync(join(state, "current")));
    if (/^[0-9a-f]{40}$/.test(release)) version = release.slice(0, 12);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  return json({ status: deploymentStatus(), version });
}

export async function POST(request: Request) {
  if (!sameSite(request) || request.headers.get("x-ayar-owner") !== "1" ||
      !(await allowed())) return json({}, 403);
  if (!enabled()) return json({ status: "unavailable" }, 503);
  if (deploymentStatus() === "running") return json({ status: "running" }, 202);
  if (!quota("owner-production-deploy", 1, 10_000)) return json({}, 429);

  const child = spawn("/bin/bash", [runner], {
    cwd: state,
    env: { HOME: home, PATH: process.env.PATH ?? "/usr/bin:/bin", NODE_ENV: "production" },
    detached: true,
    stdio: "ignore",
  });
  const started = await new Promise<boolean>((resolve) => {
    child.once("error", () => resolve(false));
    child.once("spawn", () => resolve(true));
  });
  if (!started) return json({ status: "failed" }, 503);
  child.unref();
  return json({ status: "running" }, 202);
}
