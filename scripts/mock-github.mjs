// Local stand in for the two GitHub endpoints that src/data/release.ts reads, so
// builds and tests do not use the anonymous rate limit (60 calls an hour).
//   node scripts/mock-github.mjs &
//   GITHUB_API_BASE=http://localhost:4399 GITHUB_RAW_BASE=http://localhost:4399 npm run build
// The changelog comes from the app repository next door when it exists, and from the
// test fixture otherwise.
import { existsSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 4399);
const release = readFileSync('tests/fixtures/release-good.json', 'utf8');
const appChangelog = '../gophershell/CHANGELOG.md';
const changelog = readFileSync(
  existsSync(appChangelog) ? appChangelog : 'tests/fixtures/changelog.md',
  'utf8',
);

createServer((req, res) => {
  const path = new URL(req.url ?? '/', 'http://localhost').pathname;
  if (path.endsWith('/releases/latest')) {
    res.writeHead(200, { 'Content-Type': 'application/json' }).end(release);
  } else if (path.endsWith('/releases')) {
    res.writeHead(200, { 'Content-Type': 'application/json' }).end(`[${release}]`);
  } else if (path.endsWith('/CHANGELOG.md')) {
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' }).end(changelog);
  } else {
    res.writeHead(404).end('not found');
  }
}).listen(port, () => console.log(`Mock GitHub on http://localhost:${port}`));
