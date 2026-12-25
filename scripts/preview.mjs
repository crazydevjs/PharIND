// Serves the built site in ./out the way a normal web host would.  Run: npm run preview
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { createGzip } from "node:zlib";

const ROOT = resolve("out");
const PORT = Number(process.env.PORT ?? process.argv[2] ?? 4000);
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".txt": "text/plain; charset=utf-8",
  ".json": "application/json", ".xml": "application/xml", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4",
};

if (!existsSync(ROOT)) {
  console.error('Nothing to show yet. Run "npm run build" first.');
  process.exit(1);
}

createServer((req, res) => {
  const { pathname } = new URL(req.url ?? "/", "http://x");
  let file = normalize(join(ROOT, decodeURIComponent(pathname)));
  if (file !== ROOT && !file.startsWith(ROOT + sep)) return void res.writeHead(403).end();
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith("/")) return void res.writeHead(308, { Location: `${pathname}/` }).end();
    file = join(file, "index.html");
  }
  let status = 200;
  if (!existsSync(file)) {
    status = 404;
    file = join(ROOT, "404.html");
  }
  const type = TYPES[extname(file)] ?? "application/octet-stream";
  const zip = /text|json|xml|svg/.test(type) && /gzip/.test(String(req.headers["accept-encoding"]));
  const size = statSync(file).size;
  // Safari only plays video from servers that can send part of a file.
  const range = /^bytes=(\d*)-(\d*)$/.exec(String(req.headers.range ?? ""));
  if (range && type.startsWith("video/")) {
    const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end) return void res.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
    res.writeHead(206, { "Content-Type": type, "Accept-Ranges": "bytes", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 });
    return void createReadStream(file, { start, end }).pipe(res);
  }
  if (req.method === "HEAD") return void res.writeHead(status, { "Content-Type": type }).end();
  res.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": pathname.startsWith("/_next/static/") ? "public, max-age=31536000, immutable" : "no-cache",
    ...(zip ? { "Content-Encoding": "gzip" } : { "Content-Length": size, "Accept-Ranges": "bytes" }),
  });
  const s = createReadStream(file);
  (zip ? s.pipe(createGzip()) : s).pipe(res);
}).listen(PORT, () => console.log(`PharInd preview: http://localhost:${PORT}`));
