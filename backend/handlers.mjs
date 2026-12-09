import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BODY_BYTES = 16 * 1024;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOCAL_SUBMISSIONS_FILE = path.join(__dirname, "data", "contacts.ndjson");

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(body);
}

class PayloadTooLargeError extends Error {}

function readJsonBody(req) {
  if (req.body !== undefined) {
    const serialized = typeof req.body === "string" ? req.body : JSON.stringify(req.body);
    if (Buffer.byteLength(serialized, "utf8") > MAX_BODY_BYTES) {
      return Promise.reject(new PayloadTooLargeError("Request payload exceeds 16 KB limit"));
    }
    if (typeof req.body === "string") {
      try {
        return Promise.resolve(req.body.trim() ? JSON.parse(req.body) : {});
      } catch (err) {
        return Promise.reject(err);
      }
    }
    return Promise.resolve(req.body);
  }

  // Drain oversized streams cleanly instead of throwing mid-iterator so the 413 response can flush.
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let tooLarge = false;

    req.on("data", (chunk) => {
      if (tooLarge) return;
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
      total += buf.length;
      if (total > MAX_BODY_BYTES) {
        tooLarge = true;
        chunks.length = 0;
        return;
      }
      chunks.push(buf);
    });

    req.on("end", () => {
      if (tooLarge) {
        reject(new PayloadTooLargeError("Request payload exceeds 16 KB limit"));
        return;
      }
      const raw = Buffer.concat(chunks).toString("utf8").trim();
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });

    req.on("error", reject);
  });
}

async function persistOrDeliverContact(entry) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(5000),
    });
    if (!upstream.ok) {
      throw new Error(`Webhook responded with ${upstream.status}`);
    }
    return;
  }

  if (process.env.VERCEL === "1") {
    throw new Error("CONTACT_WEBHOOK_URL is not configured in Vercel environment");
  }

  await mkdir(path.dirname(LOCAL_SUBMISSIONS_FILE), { recursive: true });
  await appendFile(LOCAL_SUBMISSIONS_FILE, `${JSON.stringify(entry)}\n`, "utf8");
}

export async function handleHealth(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  return sendJson(res, 200, {
    ok: true,
    service: "momentogrowth-api",
    timestamp: new Date().toISOString(),
  });
}

export async function handleContact(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  let data;
  try {
    data = await readJsonBody(req);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return sendJson(res, 413, { ok: false, error: error.message });
    }
    return sendJson(res, 400, { ok: false, error: "Invalid JSON body" });
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return sendJson(res, 400, { ok: false, error: "Request body must be a JSON object" });
  }

  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const phone = typeof data.phone === "string" ? data.phone.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";

  if (name.length > 100) {
    return sendJson(res, 400, { ok: false, error: "Name must be 100 characters or fewer." });
  }
  if (email && (email.length > 160 || !EMAIL_RE.test(email))) {
    return sendJson(res, 400, { ok: false, error: "Please enter a valid email address." });
  }
  if (phone && (phone.length < 7 || phone.length > 30)) {
    return sendJson(res, 400, { ok: false, error: "Please enter a valid phone or WhatsApp number." });
  }
  if (!phone && !email) {
    return sendJson(res, 400, { ok: false, error: "Please enter a phone/WhatsApp number or email address." });
  }
  if (message.length > 2000) {
    return sendJson(res, 400, { ok: false, error: "Message must be 2000 characters or fewer." });
  }

  try {
    await persistOrDeliverContact({
      name,
      email,
      phone,
      message,
      submittedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Failed to persist/deliver contact submission:", error);
    return sendJson(res, 503, {
      ok: false,
      error: "Unable to record your request right now. Please WhatsApp or call +91 75691 02251 or message @momento_growth on Instagram.",
    });
  }

  return sendJson(res, 201, {
    ok: true,
    message: "Strategy call request received. We'll be in touch shortly.",
  });
}
