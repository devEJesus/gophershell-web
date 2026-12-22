import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

function* htmlFiles(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) yield* htmlFiles(path);
    else if (name.endsWith('.html')) yield path;
  }
}

test('internal links resolve and external links point to the project', async ({
  request,
}, info) => {
  test.skip(info.project.name !== 'desktop', 'one run is enough');
  const internal = new Set<string>();
  const external = new Set<string>();
  for (const file of htmlFiles('dist')) {
    const html = readFileSync(file, 'utf8');
    for (const m of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
      const href = m[1];
      if (href.startsWith('http')) external.add(href);
      else if (href.startsWith('/')) internal.add(href.split('#')[0]);
    }
  }
  for (const href of internal) {
    if (!href) continue;
    const res = await request.get(href);
    expect(res.status(), href).toBe(200);
  }
  for (const href of external) {
    expect(href, href).toMatch(
      /^https:\/\/(github\.com\/devEJesus\/gophershell|www\.youtube\.com\/(watch\?v=DBOOzrCWRYE))/,
    );
  }
});
