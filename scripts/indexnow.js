// Tells Bing and the other IndexNow search engines about every page of the published site.
// Run it after a deploy that changes content: npm run indexnow
// The key is public on purpose: the build publishes it at /<key>.txt to prove who owns the site.
const HOST = 'cryptovictor.dev';
const KEY = '4b41e5d06e59a6a6c800307ea74b419b';

const send = async () => {
  const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  const urlList = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => url);
  const published = await (await fetch(`https://${HOST}/${KEY}.txt`)).text();
  if (!urlList.length || published.trim() !== KEY) throw new Error('The sitemap or the key is not published yet');

  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, urlList })
  });
  console.log(`${urlList.length} pages sent: ${response.status} ${await response.text()}`);
  if (!response.ok) process.exitCode = 1;
};

module.exports = { KEY };

if (require.main === module) send().catch(error => { console.error(error.message); process.exitCode = 1; });
