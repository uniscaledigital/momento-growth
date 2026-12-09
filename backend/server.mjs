import http from "node:http";
import { handleContact, handleHealth } from "./handlers.mjs";

const host = process.env.API_HOST || "127.0.0.1";
const port = Number(process.env.API_PORT || 3001);

const server = http.createServer(async (req, res) => {
  try {
    let pathname;
    try {
      pathname = new URL(req.url || "/", "http://localhost").pathname;
    } catch {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "Malformed request URL" }));
      return;
    }

    if (pathname === "/api/health") {
      await handleHealth(req, res);
      return;
    }
    if (pathname === "/api/contact") {
      await handleContact(req, res);
      return;
    }

    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "Not found" }));
  } catch (error) {
    console.error("Unhandled API error:", error);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
    }
    if (!res.writableEnded) {
      res.end(JSON.stringify({ ok: false, error: "Internal server error" }));
    }
  }
});

server.listen(port, host, () => {
  console.log(`API server listening on http://${host}:${port}`);
});
