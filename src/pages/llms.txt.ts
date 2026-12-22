import type { APIRoute } from 'astro';
import { getRelease } from '../data/release';
import { importCards, limits, platforms, site } from '../data/site';

export const GET: APIRoute = async () => {
  const release = await getRelease();
  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is an SSH client for Linux and Windows, in the spirit of MobaXterm: saved sessions in folders, tabbed terminals, a files panel (SFTP) next to every terminal and a performance page for the server. It is built with Go, Wails and xterm.js. License: MIT. Latest release: ${release.tag} (${release.date}).`,
    '',
    '## Links',
    '',
    `- [Home page](${site.url}/): features, downloads, FAQ`,
    `- [Getting started](${site.url}/docs/): install, connect, import, files, split view, snippets, tunnels`,
    `- [SSH client for Linux](${site.url}/ssh-client-linux/): OpenSSH config, ssh-agent and install steps`,
    `- [PuTTY alternative](${site.url}/putty-alternative/): tabs, files panel and .ppk keys`,
    `- [MobaXterm alternative](${site.url}/mobaxterm-alternative/): what it covers and what it does not`,
    `- [Changelog](${site.url}/changelog/): every release`,
    `- [Latest release](${release.releaseUrl}): Windows .zip, Linux .tar.gz, SHA256SUMS`,
    `- [Source code](${site.repoUrl}): GitHub, MIT license`,
    `- [Issues](${site.issuesUrl}): bug reports and ideas`,
    `- [Privacy](${site.url}/privacy/)`,
    `- [Full text for language models](${site.url}/llms-full.txt)`,
    '',
    '## Platforms',
    '',
    `- Windows: ${platforms.windows.detail}`,
    `- Linux: ${platforms.linux.detail}`,
    '',
    '## Imports',
    '',
    ...importCards.map((c) => `- ${c.title}: ${c.short}`),
    '',
    '## Limits',
    '',
    ...limits.map((l) => `- ${l}`),
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
