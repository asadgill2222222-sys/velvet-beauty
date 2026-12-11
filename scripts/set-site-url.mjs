import { readdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const input = process.argv[2];
if (process.argv.length !== 3 || !/^https?:\/\/[^/?#@\\\s]+\/?$/i.test(input)) {
  throw new Error('Usage: node scripts/set-site-url.mjs https://real-domain');
}
const next = new URL(input).origin;
const home = await readFile(new URL('index.html', root), 'utf8');
const previous = new URL(home.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;

async function pages(directory) {
  const entries = await readdir(new URL(directory, root), { withFileTypes: true });
  return entries.filter(entry => entry.isFile() && entry.name.endsWith('.html'))
    .map(entry => directory + entry.name);
}

if (previous !== next) {
  const files = [...await pages(''), ...await pages('services/'), 'sitemap.xml', 'robots.txt', 'README.md'];
  // Keep the canonical that identifies the old origin until all other writes succeed.
  for (const name of [...files.filter(name => name !== 'index.html'), 'index.html']) {
    const file = new URL(name, root);
    const original = await readFile(file, 'utf8');
    const updated = original.replaceAll(previous + '/', next + '/');
    if (updated !== original) await writeFile(file, updated);
  }
}
console.log('Site origin: ' + next);
