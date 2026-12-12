import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const origin = 'https://www.hyaw.tech';
const host = new URL(origin).hostname;
const key = 'd59edbf63ef12a919f95877acdfa41d2';
const keyLocation = `${origin}/${key}.txt`;
const endpoint = 'https://api.indexnow.org/indexnow';

async function request(url, options = {}) {
  return fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
}

function normalize(value) {
  const url = new URL(value, origin);
  if (url.origin !== origin || url.username || url.password || url.hash || url.search) {
    throw new Error(`Only canonical Hyaw URLs without query strings or fragments are supported: ${value}`);
  }
  return url.href;
}

export async function sitemapUrls() {
  const response = await request(`${origin}/sitemap.xml`, { redirect: 'error' });
  if (!response.ok) throw new Error(`Sitemap returned HTTP ${response.status}`);
  const xml = await response.text();
  if (!/<urlset[\s>]/.test(xml)) throw new Error('Expected a sitemap URL set');
  const urls = Array.from(xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g), match =>
    normalize(match[1].replace(/&amp;/g, '&'))
  );
  if (!urls.length) throw new Error('No URLs found in production sitemap');
  return urls;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const selected = args.filter(arg => arg !== '--dry-run');
  if (!selected.length || (selected.includes('--all') && selected.length !== 1) ||
      selected.some(arg => arg.startsWith('--') && arg !== '--all')) {
    throw new Error('Usage: npm run indexnow -- --all [--dry-run] OR npm run indexnow -- /changed-page/ [more paths]');
  }
  await verifyKey();
  const urls = [...new Set(selected[0] === '--all' ? await sitemapUrls() : selected.map(normalize))];
  if (urls.length > 10000) throw new Error('IndexNow accepts at most 10,000 URLs per request');
  if (dryRun) {
    console.log(`Validated ${urls.length} URLs (not submitted):\n${urls.join('\n')}`);
    return;
  }
  await submitUrls(urls);
}

export async function verifyKey() {
  const localKey = (await readFile(new URL(`../public/${key}.txt`, import.meta.url), 'utf8')).trim();
  if (localKey !== key) throw new Error('Local key file mismatch');
  const keyResponse = await request(keyLocation, { redirect: 'error' });
  if (!keyResponse.ok || (await keyResponse.text()).trim() !== key) {
    throw new Error('Production key file is not accessible or does not match. Deploy the key first.');
  }
}

export async function submitUrls(values) {
  const urls = [...new Set(values.map(normalize))];
  if (!urls.length || urls.length > 10000) throw new Error('Expected 1–10,000 URLs');
  const response = await request(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList: urls }),
  });
  const body = await response.text();
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow returned HTTP ${response.status}: ${body.slice(0, 500)}`);
  }
  console.log(`IndexNow accepted ${urls.length} URL notifications (HTTP ${response.status}). This does not confirm indexing.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
