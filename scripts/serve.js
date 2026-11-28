// Enkel lokal server for dist/: npm run serve  →  http://localhost:8080
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const dist = path.resolve('dist');
const typer = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.gif': 'image/gif', '.png': 'image/png', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const port = +process.env.PORT || 8080;
http.createServer((req, res) => {
  let p = path.join(dist, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (!p.startsWith(dist)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { res.writeHead(404, { 'content-type': typer['.html'] }); fs.createReadStream(path.join(dist, '404.html')).pipe(res); return; }
  res.writeHead(200, { 'content-type': typer[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(port, () => console.log(`Claude Skolen kjører på http://localhost:${port}`));
