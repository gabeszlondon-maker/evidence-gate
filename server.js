import { createServer } from "node:http";
import { readFileSync, existsSync, statSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";
import * as tls from "node:tls";
import { createFixture } from "./lib/fixture.js";
import { analyzeEvidence, preparedFallbackAvailable } from "./lib/openai.js";
import { applyAnalysis, submitAttestation } from "./lib/rules.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const PUBLIC_ROOT = join(ROOT, "public");
const sessions = new Map();
const rateWindows = new Map();
const PORT = Number(process.env.PORT || 4173);

function loadLocalEnv() {
  const envPath = join(ROOT, ".env.local");
  if (!existsSync(envPath)) return;
  const contents = readFileSync(envPath, "utf8");
  for (const line of contents.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    let value = match[2].trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
    process.env[match[1]] = value;
  }
}

loadLocalEnv();
if (typeof tls.setDefaultCACertificates === "function") {
  try { tls.setDefaultCACertificates("system"); } catch {}
}

function parseCookies(header = "") {
  return Object.fromEntries(header.split(";").map((part) => part.trim().split("=")).filter((pair) => pair.length === 2));
}

function getSession(req, res) {
  const cookies = parseCookies(req.headers.cookie);
  let id = cookies.terelia_session;
  if (!id || !/^[a-f0-9-]{36}$/.test(id)) {
    id = randomUUID();
    res.setHeader("Set-Cookie", `terelia_session=${id}; Path=/; HttpOnly; SameSite=Lax; Max-Age=86400`);
  }
  if (!sessions.has(id)) sessions.set(id, createFixture());
  return { id, state: sessions.get(id) };
}

function securityHeaders(res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
}

function json(res, status, payload) {
  securityHeaders(res);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(payload));
}

function publicState(state) {
  return {
    ...state,
    integration: {
      envDetected: Boolean(process.env.OPENAI_API_KEY),
      requestedModel: process.env.OPENAI_MODEL || "gpt-5.6-luna",
      keyExposure: "server-only"
    }
  };
}

async function readJson(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 64_000) throw new Error("request_too_large");
  }
  if (!data) return {};
  return JSON.parse(data);
}

function rateLimited(req) {
  const key = req.socket.remoteAddress || "local";
  const now = Date.now();
  const current = rateWindows.get(key) || { start: now, count: 0 };
  if (now - current.start > 60_000) {
    current.start = now;
    current.count = 0;
  }
  current.count += 1;
  rateWindows.set(key, current);
  return current.count > 90;
}

function serveStatic(req, res) {
  const urlPath = new URL(req.url, "http://localhost").pathname;
  const requested = urlPath === "/" ? "index.html" : urlPath.slice(1);
  const safe = normalize(requested).replace(/^(\.\.[/\\])+/, "");
  const path = join(PUBLIC_ROOT, safe);
  if (!path.startsWith(PUBLIC_ROOT) || !existsSync(path) || !statSync(path).isFile()) return false;
  const contentTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png"
  };
  securityHeaders(res);
  res.writeHead(200, { "Content-Type": contentTypes[extname(path)] || "application/octet-stream", "Cache-Control": extname(path) === ".html" ? "no-cache" : "public, max-age=300" });
  res.end(readFileSync(path));
  return true;
}

const server = createServer(async (req, res) => {
  if (rateLimited(req)) return json(res, 429, { error: "Too many requests. Try again shortly." });
  const url = new URL(req.url, "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/api/health") {
      return json(res, 200, { status: "ok", openaiConfigured: Boolean(process.env.OPENAI_API_KEY), fallbackAvailable: preparedFallbackAvailable() });
    }
    if (url.pathname.startsWith("/api/")) {
      const session = getSession(req, res);
      if (req.method === "GET" && url.pathname === "/api/project-state") return json(res, 200, publicState(session.state));
      if (req.method === "GET" && url.pathname === "/api/brief") {
        return session.state.brief ? json(res, 200, session.state.brief) : json(res, 409, { error: "A citation-validated brief is not available." });
      }
      if (req.method === "POST" && url.pathname === "/api/demo/reset") {
        const fresh = createFixture();
        sessions.set(session.id, fresh);
        return json(res, 200, publicState(fresh));
      }
      if (req.method === "POST" && url.pathname === "/api/analysis-runs") {
        if (session.state.projectState !== "review_required" && session.state.projectState !== "analysis_failed") {
          return json(res, 409, { error: "Analysis is not available in the current project state." });
        }
        const { result, run } = await analyzeEvidence(session.state);
        const next = applyAnalysis(session.state, result, run);
        sessions.set(session.id, next);
        return json(res, 200, publicState(next));
      }
      if (req.method === "POST" && url.pathname === "/api/attestations") {
        const input = await readJson(req);
        const result = submitAttestation(session.state, input);
        if (!result.ok) return json(res, 422, { error: result.error, missing: result.missing, state: publicState(result.state) });
        sessions.set(session.id, result.state);
        return json(res, 200, publicState(result.state));
      }
      return json(res, 404, { error: "API route not found." });
    }
    if (req.method === "GET" && serveStatic(req, res)) return;
    json(res, 404, { error: "Not found." });
  } catch (error) {
    json(res, error?.message === "request_too_large" ? 413 : 500, { error: "The request could not be completed. Your project state has not changed." });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  process.stdout.write(`Evidence Gate server ready at http://127.0.0.1:${PORT}\n`);
});

function shutdown() {
  server.close(() => process.exit(0));
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
