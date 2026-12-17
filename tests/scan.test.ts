import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { inlineScriptHashes, removeSkipRegions, scanHtml } from '../scripts/scan-lib.mjs';
import { headSnippet } from '../src/data/headSnippet';
import { detectOs } from '../src/scripts/os-rules.js';

describe('scanHtml', () => {
  it('reports every failing pattern', () => {
    const html = `<p>[[author: tagline]] TODO lorem Ipsum</p><a href="#">x</a><a href="">y</a>
      <p>Effortless and World   class.</p>`;
    const rules = scanHtml(html).map((h: { rule: string }) => h.rule);
    expect(rules).toContain('author marker');
    expect(rules).toContain('TODO');
    expect(rules).toContain('lorem');
    expect(rules).toContain('empty anchor');
    expect(rules).toContain('empty link');
    expect(rules).toContain('banned phrase "effortless"');
    expect(rules).toContain('banned phrase "world class"');
  });

  it('passes clean copy', () => {
    expect(scanHtml('<p>Free and open source.</p><a href="/x">x</a>')).toEqual([]);
  });

  it('skips a data-scan-skip region, nested tags included', () => {
    const html = `<div data-scan-skip class="a"><div>{{host}} effortless TODO</div><p>more</p></div><p>after</p>`;
    expect(removeSkipRegions(html)).toBe('<p>after</p>');
    expect(scanHtml(html)).toEqual([]);
  });

  it('does not skip content outside the region', () => {
    const html = `<div data-scan-skip>ok</div><p>effortless</p>`;
    expect(scanHtml(html)).toHaveLength(1);
  });

  it('hashes inline scripts without a type or src', () => {
    const html = `<script>${headSnippet}</script><script type="module" src="/a.js"></script><script type="application/ld+json">{}</script>`;
    const hashes = inlineScriptHashes(html);
    expect(hashes).toHaveLength(1);
  });
});

describe('CSP', () => {
  it('has the hash of the head snippet in public/_headers', () => {
    const hash = createHash('sha256').update(headSnippet).digest('base64');
    expect(readFileSync('public/_headers', 'utf8')).toContain(`'sha256-${hash}'`);
  });
});

describe('detectOs', () => {
  const cases: Array<[string, string]> = [
    ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130 Safari/537.36', 'windows'],
    ['Mozilla/5.0 (X11; Linux x86_64) Gecko/20100101 Firefox/133.0', 'linux'],
    ['Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0', 'linux'],
    ['Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/130 Mobile Safari/537.36', 'other'],
    ['Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) Chrome/130 Safari/537.36', 'other'],
    ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15', 'other'],
    ['Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Safari/604.1', 'other'],
    ['Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) Safari/604.1', 'other'],
    ['', 'other'],
  ];
  it.each(cases)('%s -> %s', (ua, expected) => {
    expect(detectOs(ua)).toBe(expected);
  });
});
