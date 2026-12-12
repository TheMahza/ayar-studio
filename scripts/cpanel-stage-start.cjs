const { existsSync } = require("node:fs");
const { homedir } = require("node:os");
const { join } = require("node:path");

const releaseServer = join(homedir(), ".ayar-deploy", "stage", "current", "server.js");

if (existsSync(releaseServer)) {
  for (const name of [".env.production.local", ".env.local", ".env.production", ".env"]) {
    const file = join(__dirname, name);
    if (existsSync(file)) process.loadEnvFile(file);
  }
  require(releaseServer);
} else {
  require("./server.legacy.cjs");
}
