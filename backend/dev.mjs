import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const frontendDir = path.join(rootDir, "frontend");
const requireFromFrontend = createRequire(path.join(frontendDir, "package.json"));
const viteBin = path.join(path.dirname(requireFromFrontend.resolve("vite/package.json")), "bin", "vite.js");

let shuttingDown = false;

const backend = spawn(process.execPath, [path.join(__dirname, "server.mjs")], {
  cwd: __dirname,
  stdio: "inherit",
});

// Spawn Vite directly with Node so no cmd.exe wrapper leaves orphan processes on Windows.
const frontend = spawn(process.execPath, [viteBin], {
  cwd: frontendDir,
  stdio: "inherit",
});

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  backend.kill(signal);
  frontend.kill(signal);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

backend.on("exit", (code, signal) => {
  if (shuttingDown) return;
  shuttingDown = true;
  frontend.kill("SIGTERM");
  process.exit(code ?? (signal ? 1 : 0));
});

frontend.on("exit", (code, signal) => {
  if (shuttingDown) return;
  shuttingDown = true;
  backend.kill("SIGTERM");
  process.exit(code ?? (signal ? 1 : 0));
});
