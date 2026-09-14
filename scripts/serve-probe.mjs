/**
 * Dev-only harness for programmatic layout inspection.
 *
 * Why this exists: the agent implementing this site cannot view images, so
 * rendered layout is verified by measurement rather than by eye. Vite's SPA
 * fallback intercepts any `*.html` request (including files in `public/`),
 * so the probe page cannot be served by the app server itself. This script
 * serves the probe directly and reverse-proxies the real app underneath it,
 * keeping both on one origin so the probe can measure a same-origin iframe.
 *
 * Not part of the production build. Run: node scripts/serve-probe.mjs
 */

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, extname } from "node:path";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");

const PORT = Number(process.env.PROBE_PORT ?? 5275);
const APP_ORIGIN = process.env.APP_ORIGIN ?? "http://127.0.0.1:5273";

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json; charset=utf-8",
};

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://${req.headers.host}`);

  if (url.pathname === "/__probe.html") {
    try {
      const body = await readFile(join(ROOT, "scripts", "probe.html"));
      res.writeHead(200, { "content-type": TYPES[".html"], "cache-control": "no-store" });
      res.end(body);
    } catch (err) {
      res.writeHead(500).end(`probe read failed: ${err}`);
    }
    return;
  }

  // Everything else is the real app.
  try {
    const upstream = await fetch(APP_ORIGIN + url.pathname + url.search, {
      headers: { accept: req.headers.accept ?? "*/*" },
      redirect: "manual",
    });
    const buf = Buffer.from(await upstream.arrayBuffer());
    const type =
      upstream.headers.get("content-type") ??
      TYPES[extname(url.pathname)] ??
      "application/octet-stream";
    res.writeHead(upstream.status, { "content-type": type, "cache-control": "no-store" });
    res.end(buf);
  } catch (err) {
    res.writeHead(502).end(`upstream failed: ${err}`);
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`probe harness on http://0.0.0.0:${PORT}/__probe.html  (app: ${APP_ORIGIN})`);
});
