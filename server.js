// Tiny dependency-free static server for MMF Post.
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "public");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
};

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = path.normalize(path.join(root, urlPath));
    if (!file.startsWith(root)) file = path.join(root, "404.html");
    if (urlPath.endsWith("/")) file = path.join(file, "index.html");
    fs.readFile(file, (err, body) => {
      const status = err ? 404 : 200;
      if (err) body = fs.readFileSync(path.join(root, "404.html"));
      res.writeHead(status, {
        "content-type": err ? types[".html"] : types[path.extname(file)] || "application/octet-stream",
        "content-security-policy": "default-src 'self'; form-action 'none'; frame-ancestors 'none'",
        "x-content-type-options": "nosniff",
      });
      res.end(req.method === "HEAD" ? undefined : body);
    });
  })
  .listen(Number(process.env.PORT) || 3000, "0.0.0.0");
