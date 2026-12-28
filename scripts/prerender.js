// Runs after the client build. Writes one complete HTML file per address, so search engines
// and AI crawlers that don't run JavaScript can read the site, plus robots.txt, sitemap.xml,
// ads.txt and the 404 page.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { KEY } = require('./indexnow');

const root = path.join(__dirname, '..');
const dist = path.join(root, 'client/dist');
const serverDir = path.join(root, '.cache/server');

process.env.NODE_ENV = 'production';
execFileSync(process.execPath, [
  path.join(root, 'node_modules/parcel-bundler/bin/cli.js'), 'build', path.join(root, 'client/src/server.js'),
  '--target', 'node', '--out-dir', serverDir, '--public-url', '/', '--no-source-maps', '--log-level', '2'
], { cwd: root, stdio: 'inherit' });

const { LANGUAGES, SITE, headTags, localize, opening, pageOf, paths, render } = require(path.join(serverDir, 'server.js'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

const fill = (html, mark, replacement) => {
  if (html.split(mark).length !== 2) throw new Error(`Expected exactly one ${mark} in index.html`);
  return html.replace(mark, () => replacement);
};

// The colors usePageColors sets, so the page doesn't change color when React starts
const colorsOf = ({ dark, light }) => [['html:root', light], ['html:root.dark-mode', dark]].map(([selector, c]) => (
  `${selector}{--bg-primary:${c.bg};--bg-secondary:${c.accent}33;--text-primary:${c.text};--text-secondary:${c.muted};--accent-primary:${c.accent};--border-color:${c.accent}55}`
)).join('');

const htmlOf = address => {
  const page = pageOf(address);
  let html = template.replace(/<html lang="?[\w-]+"?/, `<html lang="${page.language === 'pt' ? 'pt-BR' : 'en'}"`);
  html = fill(html, '</head>', `${headTags(page)}\n<style>${colorsOf(page.colors)}</style></head>`);
  html = fill(html, '<div id="root"></div>', `${page.path === '/' && page.found ? opening : ''}<div id="root" data-prerendered>${render(address)}</div>`);

  // The two builds name the images on their own; a mismatch would publish broken pages
  for (const [, file] of html.matchAll(/(?:src|href|content)="(?:https:\/\/cryptovictor\.dev)?(\/[^"/]+\.[0-9a-f]{8}\.\w+)"/g)) {
    if (!fs.existsSync(path.join(dist, file))) throw new Error(`${address} uses ${file}, which is not in the build`);
  }
  return html;
};

const write = (file, content) => {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
};

const addresses = paths.flatMap(address => LANGUAGES.map(language => localize(address, language)));
addresses.forEach(address => {
  if (!pageOf(address).found) throw new Error(`No page for ${address}`);
  write(address === '/' ? 'index.html' : `${address.slice(1)}.html`, htmlOf(address));
});
write('404.html', htmlOf('/404'));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${addresses.map(address => {
  const { url, alternates } = pageOf(address);
  return `  <url>
    <loc>${url}</loc>
${alternates.map(([language, href]) => `    <xhtml:link rel="alternate" hreflang="${language}" href="${href}"/>`).join('\n')}
  </url>`;
}).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write(`${KEY}.txt`, KEY);
write('ads.txt', 'google.com, pub-8541593349472492, DIRECT, f08c47fec0942fa0\n');

console.log(`Wrote ${addresses.length} pages, 404.html, sitemap.xml, robots.txt and ads.txt`);
