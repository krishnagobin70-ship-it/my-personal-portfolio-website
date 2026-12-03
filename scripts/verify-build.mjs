import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('../dist/', import.meta.url);
const rootPath = decodeURIComponent(root.pathname);
if (!existsSync(rootPath)) throw new Error('dist/ is missing. Run npm run build first.');

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const path = join(dir, entry.name);
  return entry.isDirectory() ? walk(path) : [path];
});
const htmlFiles = walk(rootPath).filter((file) => file.endsWith('.html'));
const errors = [];
let bookingLinks = 0;
const resolveLocal = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (!clean || !clean.startsWith('/')) return null;
  if (clean === '/') return join(rootPath, 'index.html');
  if (clean.endsWith('.html')) return join(rootPath, clean.slice(1));
  return join(rootPath, clean.slice(1), 'index.html');
};

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const label = relative(rootPath, file);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${label}: missing title`);
  if (!/<meta name="description" content="[^"]+"/.test(html)) errors.push(`${label}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/[^"]+"/.test(html)) errors.push(`${label}: missing canonical URL`);
  if (!/<meta property="og:title"/.test(html) || !/<meta name="twitter:card"/.test(html)) errors.push(`${label}: missing social metadata`);
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { errors.push(`${label}: invalid JSON-LD`); }
  }
  for (const match of html.matchAll(/<(?:a|link|script|img)[^>]+(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (/^(https?:|mailto:|tel:|data:)/.test(href) || href.startsWith('#')) continue;
    const target = resolveLocal(href);
    if (target && !existsSync(target) && !existsSync(join(rootPath, href.slice(1)))) errors.push(`${label}: broken local reference ${href}`);
  }
  for (const match of html.matchAll(/<a[^>]+href="([^"]+)"[^>]*>Book a Free Consultation Call<\/a>/g)) {
    bookingLinks += 1;
    if (match[1] !== '/contact/#booking') errors.push(`${label}: inconsistent booking destination ${match[1]}`);
  }
}

for (const required of ['index.html','404.html','robots.txt','sitemap.xml','digital-madhu-logo.png','og-image.svg']) {
  if (!existsSync(join(rootPath, required))) errors.push(`missing required output: ${required}`);
}

if (!bookingLinks) errors.push('No primary booking CTAs found.');
if (htmlFiles.length < 21) errors.push(`Expected at least 21 generated pages, found ${htmlFiles.length}.`);

if (errors.length) {
  console.error(`Verification failed with ${errors.length} issue(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Verified ${htmlFiles.length} HTML pages, ${bookingLinks} primary booking CTAs, local links, metadata, JSON-LD, sitemap, robots, favicon, and social image.`);
