// Local server that answers like Vercel does with vercel.json.
// Plain Node on purpose: with Express in package.json, Vercel takes the site for an Express app
// and answers unknown addresses with the home page instead of the 404 page.
const fs = require('fs');
const http = require('http');
const path = require('path');
const { redirects } = require('../vercel.json');

const dist = path.join(__dirname, '../client/dist');
const PORT = process.env.PORT || 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.map': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const isFile = file => fs.existsSync(file) && fs.statSync(file).isFile();

const fileOf = pathname => {
  const target = path.join(dist, pathname === '/' ? 'index.html' : pathname);
  if (target !== dist && !target.startsWith(dist + path.sep)) return null;
  // /projects is projects.html, even though there is also a projects folder
  return [target, `${target.replace(/\/$/, '')}.html`].find(isFile);
};

http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(req.url.split('?')[0]);
  } catch (e) {
    res.writeHead(400).end();
    return;
  }
  const redirect = redirects.find(({ source }) => source === pathname);
  if (redirect) {
    res.writeHead(redirect.statusCode, { Location: redirect.destination }).end();
    return;
  }
  const found = fileOf(pathname);
  const file = found || path.join(dist, '404.html');
  res.writeHead(found ? 200 : 404, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`listening at http://localhost:${PORT}`));
