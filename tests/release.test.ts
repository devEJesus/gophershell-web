import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { changelogHistory, changelogWindow, getRelease, parseChangelog } from '../src/data/release';

const releaseJson = JSON.parse(readFileSync('tests/fixtures/release-good.json', 'utf8'));
const changelogText = readFileSync('tests/fixtures/changelog.md', 'utf8');

function fakeFetch(
  release: unknown,
  changelog: string | null = changelogText,
  apiStatus = 200,
  list: unknown = [],
) {
  return (async (url: string | URL | Request) => {
    const u = String(url);
    if (u.includes('/releases/latest')) {
      return new Response(JSON.stringify(release), { status: apiStatus });
    }
    if (u.includes('/CHANGELOG.md')) {
      return changelog === null
        ? new Response('not found', { status: 404 })
        : new Response(changelog, { status: 200 });
    }
    if (u.includes('/releases?per_page')) {
      return new Response(JSON.stringify(list), { status: 200 });
    }
    return new Response('unexpected url', { status: 500 });
  }) as unknown as typeof fetch;
}

function without(name: string) {
  return {
    ...releaseJson,
    assets: releaseJson.assets.filter((a: { name: string }) => a.name !== name),
  };
}

describe('getRelease downloads', () => {
  it('sums download_count over all assets of all releases', async () => {
    const list = [
      { assets: [{ download_count: 5 }, { download_count: 7 }] },
      { assets: [{ download_count: 3 }] },
    ];
    const r = await getRelease({ fetch: fakeFetch(releaseJson, changelogText, 200, list) });
    expect(r.downloads).toBe(15);
  });

  it('gives null when the release list cannot be read', async () => {
    const r = await getRelease({ fetch: fakeFetch(releaseJson, changelogText, 200, 'x') });
    expect(r.downloads).toBeNull();
  });
});

describe('getRelease', () => {
  it('returns the release object for a complete release', async () => {
    const r = await getRelease({ fetch: fakeFetch(releaseJson), token: 'x' });
    expect(r.tag).toBe('v0.11.0');
    expect(r.version).toBe('0.11.0');
    expect(r.date).toBe('2026-12-16');
    expect(r.windows.name).toBe('gophershell-v0.11.0-windows-amd64.zip');
    expect(r.linux.url).toContain('linux-amd64.tar.gz');
    expect(r.checksumsUrl).toContain('SHA256SUMS');
    expect(r.releasesUrl).toBe('https://github.com/devEJesus/gophershell/releases');
    expect(r.changelog.map((b) => b.version)).toEqual(['0.11.0', '0.10.0', '0.9.0']);
  });

  it('fails when the Windows asset is missing', async () => {
    const asset = 'gophershell-v0.11.0-windows-amd64.zip';
    await expect(getRelease({ fetch: fakeFetch(without(asset)) })).rejects.toThrow(
      `exactly one release asset named ${asset}, found 0`,
    );
  });

  it('fails when an asset is duplicated', async () => {
    const dup = { ...releaseJson, assets: [...releaseJson.assets, releaseJson.assets[0]] };
    await expect(getRelease({ fetch: fakeFetch(dup) })).rejects.toThrow('found 2');
  });

  it('fails when SHA256SUMS is missing', async () => {
    await expect(getRelease({ fetch: fakeFetch(without('SHA256SUMS')) })).rejects.toThrow(
      'SHA256SUMS',
    );
  });

  it('fails when the changelog has no block for the released version', async () => {
    const newer = { ...releaseJson, tag_name: 'v0.12.0' };
    newer.assets = releaseJson.assets.map((a: { name: string; browser_download_url: string }) => ({
      ...a,
      name: a.name.replace('v0.11.0', 'v0.12.0'),
    }));
    await expect(getRelease({ fetch: fakeFetch(newer) })).rejects.toThrow(
      'no block for version 0.12.0',
    );
  });

  it('fails when the changelog cannot be fetched', async () => {
    await expect(getRelease({ fetch: fakeFetch(releaseJson, null) })).rejects.toThrow('status 404');
  });

  it('fails on a non-200 API response', async () => {
    await expect(getRelease({ fetch: fakeFetch({}, changelogText, 403) })).rejects.toThrow(
      'status 403',
    );
  });

  it('fails when the release has no tag_name', async () => {
    await expect(getRelease({ fetch: fakeFetch({ assets: [] }) })).rejects.toThrow('no tag_name');
  });
});

describe('parseChangelog', () => {
  const blocks = parseChangelog(changelogText);

  it('skips the Unreleased block and keeps version order', () => {
    expect(blocks.map((b) => b.version)).toEqual(['0.11.0', '0.10.0', '0.9.0', '0.4.0']);
  });

  it('reads the date from the heading', () => {
    expect(blocks[0].date).toBe('2026-12-16');
  });

  it('keeps sections in order and joins wrapped bullets', () => {
    expect(blocks[0].sections.map((s) => s.title)).toEqual(['Changed', 'Added']);
    expect(blocks[0].sections[0].items[0]).toBe(
      'Less memory: terminal output is sent in chunks the page acknowledges, so a flood such as `cat bigfile` no longer piles up; the files list builds only the rows on screen.',
    );
    expect(blocks[0].sections[0].items).toHaveLength(2);
  });

  it('keeps template tokens in the text', () => {
    expect(blocks[1].sections[0].items[0]).toContain('{{host}}');
  });

  it('drops a heading without bullets (the 0.6.0, 0.5.0 note)', () => {
    expect(blocks.find((b) => b.version.includes('0.5.0'))).toBeUndefined();
  });

  it('keeps a heading without an em dash with date null', () => {
    const parsed = parseChangelog('## 0.6.0, 0.5.0\n\n- Something.\n');
    expect(parsed[0]).toEqual({
      version: '0.6.0, 0.5.0',
      date: null,
      sections: [{ title: '', items: ['Something.'] }],
    });
  });
});

describe('changelogWindow', () => {
  it('returns the released version and the two blocks below it', () => {
    const w = changelogWindow(parseChangelog(changelogText), '0.10.0');
    expect(w.map((b) => b.version)).toEqual(['0.10.0', '0.9.0', '0.4.0']);
  });
});

describe('changelogHistory', () => {
  it('returns the released version and every older block', () => {
    const blocks = parseChangelog(changelogText);
    const history = changelogHistory(blocks, '0.11.0');
    expect(history[0].version).toBe('0.11.0');
    expect(history).toHaveLength(blocks.length - blocks.findIndex((b) => b.version === '0.11.0'));
  });

  it('fails for a version the changelog does not have', () => {
    expect(() => changelogHistory(parseChangelog(changelogText), '9.9.9')).toThrow('no block');
  });

  it('is part of the release object', async () => {
    const r = await getRelease({ fetch: fakeFetch(releaseJson) });
    expect(r.history[0].version).toBe('0.11.0');
    expect(r.history.length).toBeGreaterThanOrEqual(r.changelog.length);
  });
});
