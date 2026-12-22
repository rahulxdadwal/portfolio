const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = path.join(__dirname, 'dist');
const pages = fs.readdirSync(root).filter((file) => file.endsWith('.html'));
const titles = new Set();
const external = new Set();
assert(pages.includes('index.html'));
for (const file of pages) {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  const regularView = html.replace(/<template data-resume>[\s\S]*?<\/template>/g, '');
  assert(!regularView.includes('Rahul-Dadwal-Resume.pdf'), file + ' exposes a résumé link by default');
  const menu = html.match(/<dialog id="menu">([\s\S]*?)<\/dialog>/)?.[1];
  assert(menu?.includes('Rahul-Dadwal-Resume.pdf'), file + ' is missing the optional résumé menu link');
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert(title && !titles.has(title), file + ' needs a unique title');
  titles.add(title);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, file + ' contains duplicate IDs');
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (url.startsWith('https://')) {
      external.add(url);
      continue;
    }
    if (url.startsWith('mailto:')) continue;
    const [target, fragment] = url.split('#');
    if (target) assert(fs.existsSync(path.join(root, target)), file + ' missing ' + target);
    else assert(ids.includes(fragment), file + ' missing ' + url);
  }
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) {
    assert(img.includes(' alt="'), file + ' missing image alt attribute');
  }
}
console.log('Local checks passed for', pages.length, 'pages.');
if (process.argv.includes('--links')) console.log([...external].sort().join('\n'));
