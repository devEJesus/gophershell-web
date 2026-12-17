# gophershell-web

The website for [Gophershell](https://github.com/devEJesus/gophershell), an SSH client for Linux and Windows.
One static page, built with Astro and Tailwind, hosted on Cloudflare Pages at https://gophershell.edgardev.pt.

The design is in [docs/designs/landing-site.md](docs/designs/landing-site.md).

## Run it

```sh
npm ci
npm run dev            # needs network: it reads the latest GitHub release
ASTRO_OFFLINE=1 npm run dev   # offline, uses src/data/release.sample.json (dev only)
npm run build          # fails if the release data or an asset is missing
npm test               # unit tests (Vitest)
npm run scan           # placeholder and banned phrase scan of dist/
npm run test:e2e       # Playwright against dist/ (build first)
```

Node 22, as in the app's release workflow (`.nvmrc`).

GitHub allows 60 anonymous API calls an hour, which a day of local rebuilding can use up (the build then
fails with status 403). For local work, start the mock and point the build at it. The deploy workflow uses
`GITHUB_TOKEN` and the real API:

```sh
npm run mock:github &
GITHUB_API_BASE=http://localhost:4399 GITHUB_RAW_BASE=http://localhost:4399 npm run build
```

## How release data flows

`src/data/release.ts` is the only code that talks to GitHub. At build time it reads the latest release and the
`CHANGELOG.md` of that tag from `devEJesus/gophershell`. It expects exactly one Windows zip, one Linux tar.gz and
one `SHA256SUMS` per release. If anything is missing, the build fails and the previous site stays live.

The app's `release.yml` sends a `repository_dispatch` event (`release-published`) after a release. A weekly run
(Mondays 06:00 UTC) is the backstop. GitHub disables scheduled workflows after 60 days without repository
activity, so push a commit or run the workflow by hand if no release happened in that time.

## Secrets and variables

| Where                      | Name                    | What                                                                                           |
| -------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------- |
| this repository, secret    | `CLOUDFLARE_API_TOKEN`  | Cloudflare token limited to Pages edit                                                         |
| this repository, secret    | `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account id                                                                          |
| this repository, variable  | `LAUNCH_READY`          | set to `true` to turn deploys on                                                               |
| the app repository, secret | `SITE_DISPATCH_TOKEN`   | fine-grained token for this repository, Contents: Read and write, expires after at most a year |

GitHub emails you about failed runs by default (Settings, Notifications, Actions).

## Before the first deploy

The page text is complete. The tagline and the "why I built this" paragraph are drafts written for the author:
edit them in `src/data/site.ts`. Pro ideas currently arrive as GitHub issues, because Discussions are off on
the app repository. To switch to a Discussion, enable Discussions, pin a post and put its URL in
`discussionUrl`. Other text that must come from the author is written as `[[author: name]]`, and `npm run scan`
fails while any marker is on the page.

Then: run the Windows download test, add the secrets, and set `LAUNCH_READY` to `true`.

## Analytics

Off by default. To turn on Cloudflare Web Analytics, edit two places together: `site.analytics` in
`src/data/site.ts`, and add `https://static.cloudflareinsights.com` to `script-src` and
`https://cloudflareinsights.com` to `connect-src` in `public/_headers`.

## Rollback

Promote an earlier deployment in the Cloudflare Pages dashboard, or revert the commit and let the workflow
redeploy.

## Versions

Recorded in `package-lock.json`. Main packages: astro 7.5.2, @fontsource-variable/archivo, @fontsource-variable/jetbrains-mono,
vitest 5.1.2, @playwright/test 1.66.0. Styling is plain CSS in `src/styles/site.css` (no Tailwind).
