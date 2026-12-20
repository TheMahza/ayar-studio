/* eslint-disable @typescript-eslint/no-require-imports */
// Passenger startup file of the production app; installed as ~/apps/ayar-production/server.js.
const { homedir } = require("node:os");
const { join } = require("node:path");

process.env.UPLOADS_DIR ||= join(homedir(), "public_html", "uploads");
process.env.AYAR_DATA_DIR ||= join(homedir(), ".ayar-production");
require(join(homedir(), ".ayar-deploy", "production", "current", "server.js"));