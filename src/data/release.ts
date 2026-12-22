import sample from './release.sample.json';

export interface ChangelogSection {
  title: string;
  items: string[];
}

export interface ChangelogBlock {
  version: string;
  date: string | null;
  sections: ChangelogSection[];
}

export interface Asset {
  name: string;
  url: string;
}

export interface Release {
  sample?: true;
  tag: string;
  version: string;
  date: string;
  releaseUrl: string;
  releasesUrl: string;
  windows: Asset;
  linux: Asset;
  checksumsUrl: string;
  /** Total asset downloads over all releases, or null when GitHub could not be asked. */
  downloads: number | null;
  /** The released version and the two blocks below it, for the home page. */
  changelog: ChangelogBlock[];
  /** Every block from the released version down, for the changelog page. */
  history: ChangelogBlock[];
}

export interface GetReleaseOptions {
  fetch?: typeof fetch;
  apiBase?: string;
  rawBase?: string;
  repo?: string;
  token?: string;
}

interface ApiAsset {
  name: string;
  browser_download_url: string;
  download_count?: number;
}

interface ApiRelease {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  assets?: ApiAsset[];
}

/** Parse the app's CHANGELOG.md into version blocks. The Unreleased block is skipped. */
export function parseChangelog(text: string): ChangelogBlock[] {
  const blocks: ChangelogBlock[] = [];
  let block: ChangelogBlock | null = null;
  let section: ChangelogSection | null = null;
  let item: string[] | null = null;

  const flushItem = () => {
    if (item && section) section.items.push(item.join(' ').trim());
    item = null;
  };

  for (const raw of text.split(/\r?\n/)) {
    const h2 = raw.match(/^## (.+?)\s*$/);
    if (h2) {
      flushItem();
      const heading = h2[1];
      if (/^unreleased$/i.test(heading)) {
        block = null;
        section = null;
        continue;
      }
      const parts = heading.split(' — ');
      block = {
        version: parts[0].trim(),
        date: parts.length > 1 ? parts.slice(1).join(' — ').trim() : null,
        sections: [],
      };
      blocks.push(block);
      section = null;
      continue;
    }
    if (!block) continue;

    const h3 = raw.match(/^### (.+?)\s*$/);
    if (h3) {
      flushItem();
      section = { title: h3[1], items: [] };
      block.sections.push(section);
      continue;
    }

    const bullet = raw.match(/^[-*] (.*)$/);
    if (bullet) {
      flushItem();
      if (!section) {
        section = { title: '', items: [] };
        block.sections.push(section);
      }
      item = [bullet[1]];
      continue;
    }

    if (raw.trim() === '') {
      flushItem();
      continue;
    }
    if (item && /^\s+\S/.test(raw)) item.push(raw.trim());
  }
  flushItem();
  return blocks.filter((b) => b.sections.some((s) => s.items.length > 0));
}

/** The released version and the two blocks below it. */
export function changelogWindow(blocks: ChangelogBlock[], version: string): ChangelogBlock[] {
  const index = blocks.findIndex((b) => b.version === version);
  if (index === -1) {
    throw new Error(`CHANGELOG.md has no block for version ${version}`);
  }
  return blocks.slice(index, index + 3);
}

/** Sum of download_count over every asset of every release. Never fails the build. */
async function totalDownloads(
  doFetch: typeof fetch,
  apiBase: string,
  repo: string,
  headers: Record<string, string>,
): Promise<number | null> {
  try {
    const res = await doFetch(`${apiBase}/repos/${repo}/releases?per_page=100`, { headers });
    if (res.status !== 200) return null;
    const list = (await res.json()) as ApiRelease[];
    if (!Array.isArray(list)) return null;
    return list.reduce(
      (sum, r) => sum + (r.assets ?? []).reduce((n, a) => n + (a.download_count ?? 0), 0),
      0,
    );
  } catch {
    return null;
  }
}

/** The released version and every older block. */
export function changelogHistory(blocks: ChangelogBlock[], version: string): ChangelogBlock[] {
  const index = blocks.findIndex((b) => b.version === version);
  if (index === -1) {
    throw new Error(`CHANGELOG.md has no block for version ${version}`);
  }
  return blocks.slice(index);
}

function pickAsset(assets: ApiAsset[], name: string): Asset {
  const found = assets.filter((a) => a.name === name);
  if (found.length !== 1) {
    throw new Error(`Expected exactly one release asset named ${name}, found ${found.length}`);
  }
  return { name, url: found[0].browser_download_url };
}

export async function getRelease(options: GetReleaseOptions = {}): Promise<Release> {
  if (process.env.ASTRO_OFFLINE === '1' && process.env.npm_lifecycle_event === 'dev') {
    return sample as Release;
  }

  const doFetch = options.fetch ?? fetch;
  const apiBase = options.apiBase ?? process.env.GITHUB_API_BASE ?? 'https://api.github.com';
  const rawBase =
    options.rawBase ?? process.env.GITHUB_RAW_BASE ?? 'https://raw.githubusercontent.com';
  const repo = options.repo ?? process.env.GITHUB_REPO ?? 'devEJesus/gophershell';
  const token = options.token ?? process.env.GITHUB_TOKEN;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gophershell-web-build',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await doFetch(`${apiBase}/repos/${repo}/releases/latest`, { headers });
  if (res.status !== 200) {
    throw new Error(`GitHub API returned status ${res.status} for the latest release of ${repo}`);
  }
  const api = (await res.json()) as ApiRelease;
  if (!api.tag_name) throw new Error('Latest release has no tag_name');

  const tag = api.tag_name;
  const version = tag.replace(/^v/, '');
  const assets = api.assets ?? [];
  const windows = pickAsset(assets, `gophershell-${tag}-windows-amd64.zip`);
  const linux = pickAsset(assets, `gophershell-${tag}-linux-amd64.tar.gz`);
  const checksums = pickAsset(assets, 'SHA256SUMS');

  const changelogRes = await doFetch(`${rawBase}/${repo}/${tag}/CHANGELOG.md`, {
    headers: { 'User-Agent': 'gophershell-web-build' },
  });
  if (changelogRes.status !== 200) {
    throw new Error(`CHANGELOG.md at tag ${tag} returned status ${changelogRes.status}`);
  }
  const blocks = parseChangelog(await changelogRes.text());
  const changelog = changelogWindow(blocks, version);
  const history = changelogHistory(blocks, version);

  return {
    tag,
    version,
    date: (api.published_at ?? '').slice(0, 10),
    releaseUrl: api.html_url ?? `https://github.com/${repo}/releases/tag/${tag}`,
    releasesUrl: `https://github.com/${repo}/releases`,
    windows,
    linux,
    checksumsUrl: checksums.url,
    downloads: await totalDownloads(doFetch, apiBase, repo, headers),
    changelog,
    history,
  };
}
