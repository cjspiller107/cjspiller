const fs = require('node:fs');
const path = require('node:path');
const base = path.join(__dirname, 'node_modules', 'heic-to');
const dir = path.join(__dirname, 'public', 'vendor');
fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync(path.join(base, 'dist', 'iife', 'heic-to.js'), path.join(dir, 'heic-to.js'));
for (const name of ['LICENSE', 'LICENSE.md', 'LICENSE.txt', 'README.md']) {
  const from = path.join(base, name);
  if (fs.existsSync(from)) fs.copyFileSync(from, path.join(dir, 'heic-to-' + name));
}
console.log('HEIC decoder ready.');
