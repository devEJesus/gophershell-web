import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { inlineScriptHashes, scanHtml } from './scan-lib.mjs';

const root = 'dist';
const headers = readFileSync('public/_headers', 'utf8');

function* htmlFiles(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith('.html')) yield path;
  }
}

let failures = 0;
for (const file of htmlFiles(root)) {
  const html = readFileSync(file, 'utf8');
  for (const hit of scanHtml(html)) {
    failures += 1;
    console.error(`${file}: ${hit.rule}: ...${hit.context}...`);
  }
  for (const hash of inlineScriptHashes(html)) {
    if (!headers.includes(hash)) {
      failures += 1;
      console.error(`${file}: inline script hash ${hash} is not in public/_headers`);
    }
  }
}

if (failures > 0) {
  console.error(`\nScan failed with ${failures} problem(s).`);
  process.exit(1);
}
console.log('Scan passed.');
