/**
 * Fixed copy and constants. Release data (version, download links, changelog)
 * does not live here: it comes from release.ts at build time.
 *
 * Text written as [[author: name]] must come from the author. The build scan
 * fails while any such marker is on the page.
 */

export const site = {
  name: 'Gophershell',
  url: 'https://gophershell.edgardev.pt',
  repoUrl: 'https://github.com/devEJesus/gophershell',
  issuesUrl: 'https://github.com/devEJesus/gophershell/issues',
  changelogUrl: 'https://github.com/devEJesus/gophershell/blob/main/CHANGELOG.md',
  videoUrl: 'https://www.youtube.com/watch?v=DBOOzrCWRYE',
  licenseUrl: 'https://github.com/devEJesus/gophershell/blob/main/LICENSE',
  // Until a GitHub Discussion exists (Discussions are off on the app repository), Pro ideas
  // come in as issues. To switch, enable Discussions, pin a post and put its URL here.
  discussionUrl: 'https://github.com/devEJesus/gophershell/issues/new?title=Pro%20feature%20idea',
  /** Cloudflare Web Analytics. Turning it on also needs the two origins in public/_headers. */
  analytics: { enabled: false, token: '' },
  title: 'Gophershell, an SSH client for Linux and Windows',
  description:
    'Saved sessions, tabbed terminals and a files panel next to every terminal. Imports from OpenSSH, MobaXterm and PuTTY. Free and open source.',
  authorName: 'Edgar Jesus',
  tagline:
    'All your servers in one window. Sessions in folders, a terminal in every tab, and the files one click away.',
  why: 'I work with servers every day, and my connections were spread across several tools. I wanted one program that keeps them in folders, opens a shell and the files side by side, and imports what I already had. I built Gophershell for that, I use it daily, and it stays free and open source.',
} as const;

export const hero = {
  heading: ['Your SSH servers,', 'sorted into folders'],
  sub: 'Gophershell keeps your sessions, terminals and server files in one window. Import what you already have from OpenSSH, MobaXterm or PuTTY.',
  proof: 'Free and open source under the MIT license. Used every day by its author.',
} as const;

export const problem = {
  heading: 'One window instead of three tools',
  problem:
    'Servers pile up across PuTTY sessions, MobaXterm bookmarks and entries in ~/.ssh/config. Finding the right one, then opening a shell, a file transfer and a second tab, takes several tools.',
  solution:
    'Gophershell puts your sessions in folders, opens them in tabs and shows the server’s files next to the terminal. Bring your existing servers across with an import.',
} as const;

export const downloadCopy = {
  windows: 'Download for Windows',
  linux: 'Download for Linux',
  allReleases: 'All releases and older versions',
  checksums: 'SHA256 checksums',
  smartScreen:
    'Windows may show a SmartScreen warning because the app is not code signed yet. Choose More info, then Run anyway. Compare the file with the checksums if you want to check it.',
  unsupported: 'Gophershell runs on Windows and Linux (amd64). There is no macOS or arm64 build.',
} as const;

export const importCards = [
  {
    key: 'openssh',
    title: 'OpenSSH config',
    short: 'Windows and Linux. Reads ~/.ssh/config and the system config.',
    text: 'Reads ~/.ssh/config and the system config. Imports each named Host with its address, user, port, key file, jump hosts, port forwards, agent forwarding and proxy command. Wildcard hosts are skipped. Forwards Gophershell cannot run are listed as ignored.',
  },
  {
    key: 'mobaxterm',
    title: 'MobaXterm',
    short: 'Found automatically on Windows. On Linux, choose the file. SSH bookmarks only.',
    text: 'Reads MobaXterm.ini, found automatically on Windows and chosen with From file on Linux and on portable installs. Imports SSH bookmarks with their folders and key file paths. RDP, VNC and other bookmark types are skipped.',
  },
  {
    key: 'putty',
    title: 'PuTTY',
    short: 'Windows only. Reads your saved sessions from the registry.',
    text: 'Windows only. Reads saved sessions from the registry. Imports SSH sessions with address, user, port and key file path. Default Settings is skipped.',
  },
] as const;

export const importNote = 'Passwords are not imported. Imports never change the source.';

export const platforms = {
  windows: {
    title: 'Windows',
    detail:
      'Windows 10 and 11, amd64. Unzip the file and run gophershell.exe. The WebView2 runtime is included in Windows 10 and 11.',
  },
  linux: {
    title: 'Linux',
    detail:
      'amd64. Needs GTK 3 (gtk3 on Arch, libgtk-3-0 on Debian and Ubuntu) and WebKitGTK 4.1 (webkit2gtk-4.1 on Arch, libwebkit2gtk-4.1-0 on Debian and Ubuntu).',
    commands: [
      'tar -xzf gophershell-<tag>-linux-amd64.tar.gz',
      'cd gophershell-<tag>-linux-amd64',
      './install.sh',
    ],
  },
} as const;

export const limits = [
  'X11 forwarding works on Linux only. No RDP or VNC.',
  'Windows and Linux on amd64 only. There is no macOS build.',
  'The Windows build is not code signed.',
  'Dragging files into the app does not work on Linux with Wayland yet, so use the upload buttons.',
  'Imports bring hosts and settings, not passwords.',
] as const;

export const riskReversal = {
  heading: 'Free, MIT licensed, no account',
  text: 'To remove it: delete the program, delete its config folder (~/.config/gophershell/ on Linux, %AppData%\\gophershell\\ on Windows), and remove the saved passwords stored under “gophershell” in your system keyring. On Linux, ./install.sh --uninstall removes the launcher entry.',
} as const;

export const pro = {
  heading: 'Thinking about a Pro version',
  text: 'Ideas so far: sync between computers and an API for AI tools. Nothing is built, there is no price and no date. Gophershell stays free and MIT. Tell me what you would want.',
  cta: 'Share what you would want',
} as const;

export const faq: ReadonlyArray<{ q: string; a: string }> = [
  { q: 'Is it free?', a: 'Yes. It uses the MIT license and the source is on GitHub.' },
  {
    q: 'Where do my passwords go?',
    a: 'Saving a password is optional. A saved password goes to your operating system’s keyring, never into Gophershell’s own files.',
  },
  { q: 'Why does Windows show a warning?', a: downloadCopy.smartScreen },
  {
    q: 'Does it support X11, RDP or VNC?',
    a: 'X11 forwarding (ssh -X) works on Linux: tick it in a session, and windows of programs you start on the server open on your screen. It needs an X server on your computer (XWayland on Wayland) and xauth on the server. There is no X11 forwarding on Windows. RDP and VNC are not supported: Gophershell is an SSH client with a files panel.',
  },
  {
    q: 'Which Linux libraries does it need?',
    a: 'GTK 3 and WebKitGTK 4.1. On Arch: gtk3 and webkit2gtk-4.1. On Debian and Ubuntu: libgtk-3-0 and libwebkit2gtk-4.1-0.',
  },
  {
    q: 'How do I update it?',
    a: 'Gophershell checks GitHub for a new release when it starts and offers to install it, after checking the file against the published checksums. You can turn the check off in Settings.',
  },
  {
    q: 'Can I import from MobaXterm or PuTTY?',
    a: 'Yes. MobaXterm bookmarks are imported on Windows automatically and on Linux from a file you choose. PuTTY sessions are imported on Windows only. Passwords are not imported.',
  },
  { q: 'Where do I report a problem?', a: 'On GitHub Issues for the project.' },
];

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
};

export const nav = [
  { href: '#import', label: 'Import' },
  { href: '#download', label: 'Download' },
  { href: '#faq', label: 'FAQ' },
] as const;
