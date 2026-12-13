const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(process.argv[2]);
const mediaTypes = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css',
  '.js': 'application/javascript', '.png': 'image/png',
  '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml',
  '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon'
};

http.createServer((request, response) => {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  const candidate = path.resolve(root, '.' + pathname);
  if (candidate !== root && !candidate.startsWith(root + path.sep)) {
    response.writeHead(400).end();
    return;
  }

  const file = fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()
    ? path.join(candidate, 'index.html') : candidate;
  const exists = fs.existsSync(file);
  const content = exists ? file : path.join(root, '404.html');
  response.writeHead(exists ? 200 : 404, {
    'Content-Type': mediaTypes[path.extname(content)] || 'application/octet-stream',
    'X-Robots-Tag': 'noindex, nofollow',
    'Cache-Control': 'no-store'
  });
  if (request.method === 'HEAD') {
    response.end();
    return;
  }
  fs.createReadStream(content).pipe(response);
}).listen(5219, '0.0.0.0');
