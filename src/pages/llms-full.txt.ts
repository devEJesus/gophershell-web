import type { APIRoute } from 'astro';
import { getRelease } from '../data/release';
import { changelogPlain } from '../data/changelogText';
import { faq, importCards, limits, platforms, site } from '../data/site';

export const GET: APIRoute = async () => {
  const release = await getRelease();
  const out: string[] = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    site.tagline,
    '',
    site.why,
    '',
    `Website: ${site.url}/`,
    `Source: ${site.repoUrl} (MIT license)`,
    `Latest release: ${release.tag}, ${release.date}`,
    `Windows download: ${release.windows.url}`,
    `Linux download: ${release.linux.url}`,
    `Checksums: ${release.checksumsUrl}`,
    '',
    '## Platforms',
    '',
    `Windows: ${platforms.windows.detail}`,
    '',
    `Linux: ${platforms.linux.detail}`,
    '',
    '## Imports',
    '',
    ...importCards.flatMap((c) => [`### ${c.title}`, '', c.text, '']),
    '## Limits',
    '',
    ...limits.map((l) => `- ${l}`),
    '',
    '## FAQ',
    '',
    ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, '']),
    '## Changelog',
    '',
  ];
  for (const block of release.history) {
    out.push(`### ${block.version}${block.date ? ` (${block.date})` : ''}`, '');
    for (const s of block.sections) {
      if (s.title) out.push(`${s.title}:`);
      for (const item of s.items) out.push(`- ${changelogPlain(item)}`);
      out.push('');
    }
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
