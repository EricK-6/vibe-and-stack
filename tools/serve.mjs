// Tiny static file server: node tools/serve.mjs [port]
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = Number(process.argv[2] || process.env.PORT || 5317);
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".json": "application/json", ".png": "image/png", ".gif": "image/gif",
  ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".md": "text/markdown; charset=utf-8" };
// Never served: dev tools, the local backup, and dotfiles such as .git.
const hidden = (p) => p.split("/").some((seg) => seg.startsWith(".")) || /^\/(tools|backup|node_modules)(\/|$)/.test(p);

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); }
  catch { res.writeHead(400, { "content-type": "text/plain" }).end("Bad request"); return; }
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(root, path.normalize(p));
  if (!file.startsWith(root + path.sep) || hidden(p)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain" }).end("Not found"); return; }
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream",
      "cache-control": p.startsWith("/assets/") ? "public, max-age=3600" : "no-cache" });
    res.end(data);
  });
}).listen(port, "127.0.0.1", () => console.log(`V&S: Vibe & Stack running at http://localhost:${port}`));
