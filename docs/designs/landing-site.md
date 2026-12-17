# Gophershell landing site

*   **Author:** Edgar Jesus
*   **Status:** Proposed
*   **Date:** 2026-12-17

--------------------------------------------------------------------------------

## Overview

Gophershell is a desktop SSH client for Linux and Windows, written in Go with Wails. It has no web presence beyond its GitHub README. This design adds a one-page static website for it, served at `gophershell.edgardev.pt`.

The page has one job: get a developer or sysadmin who uses MobaXterm, PuTTY or an OpenSSH config to download the right build from GitHub Releases and import their existing sessions. It shows only real material: the app's screenshots, its demo video, its changelog, its MIT licence and the author's daily use. It states the app's limits openly.

The site is built with Astro and Tailwind, uses a dark theme, ships no server code and is hosted on Cloudflare Pages. The visual rules come from the author's `landing-page-design` skill.

## The Problem

A visitor who finds Gophershell today lands on a GitHub README. The README is accurate, but it has three weaknesses as a place to start:

1.  A README is not a place that a developer shares on Hacker News or Reddit as "a thing I made". A launch post needs a page with a clear first screen.
2.  The README is long. The two things a switching user needs first (how to get it, and whether their existing sessions come with them) are far from the top.
3.  The Windows build is not code signed. A visitor who has never heard of the project sees "Windows protected your PC" with no explanation at the moment they are most likely to give up. The README explains it, but only after the download.

The risk on the other side is a page that promises more than the app does. There are no users, testimonials or statistics to point to. The app uses about 150 to 300 MB of memory (not measured since the last memory work), has no X11 forwarding, no macOS build, no arm64 build, and dragging files into the app does not work on Linux with Wayland yet. A page that says "fast", "small" or "replace MobaXterm" will be corrected in public by the first commenter. The design therefore treats honest limits as a feature of the page, not as fine print.

The proposed solution is a short page built around three facts a switching user needs: where to download (with the SmartScreen note beside the Windows button), that existing sessions can be imported (with the exact scope per source), and what the app does not do.

## Goals

*   A visitor on Windows or Linux sees one primary action in the first screen: Download, shown as two buttons of equal size, one per platform. The matching one is highlighted. The click goes to the correct GitHub Releases asset, and a plain link to the Releases page sits beside the buttons. The page also works with JavaScript disabled.
*   The download links and the version text come from one source of truth, which is the latest GitHub release at build time. A new release updates the page without a manual edit.
*   Every claim on the page can be checked against the repository, the release or the changelog. The page contains no invented statistics, prices, dates, testimonials or customer logos.
*   The page states the limits that matter to a switching user: no X11, RDP, VNC or macOS; amd64 only; unsigned Windows build; no file drag and drop on Linux with Wayland yet; import scope per source; passwords are not imported.
*   The page collects no personal data and sets no cookies. A visitor who wants to give feedback on a future Pro tier does so in a public GitHub Discussion.
*   The page follows the `landing-page-design` rules where they apply (type scale, spacing tokens, flat dark backgrounds, base motion curve, tagline reveal, states, 404, meta tags, 390 px check).
*   The author can measure the two success metrics, downloads and GitHub stars, without adding tracking to the page.

## Non-Goals

*   Testimonials, customer logos, invented download or star counts, and any price or date for a Pro tier.
*   A feature comparison table against MobaXterm, PuTTY or Termius that implies equal capability.
*   A blog, a documentation site, a light theme, a second language, or a hosted demo of the app.
*   An email signup form, a backend, a database, or a serverless function.
*   Account creation, login, or any personalised content.
*   A `curl | sh` installer line. `install.sh` is inside the Linux archive and is not a release asset.
*   Changes to the Gophershell app's code or its update mechanism, beyond one added job (`notify-site`) in `release.yml` that triggers a site rebuild.
*   Code signing for the Windows build. The page describes the current state and the wording changes when signing arrives.

## Open Questions

*   **DNS (resolved).** `edgardev.pt` already uses Cloudflare name servers (`nora.ns.cloudflare.com`, `cameron.ns.cloudflare.com`). The site uses `gophershell.edgardev.pt`, added as a custom domain on the Cloudflare Pages project.
*   **Counting downloads.** Release asset download counts are available from the GitHub API, and stars from the repository. Does the author want a small private script or a manual check for this, or should the page show a live star count? The current proposal shows no counts on the page.
*   **Analytics (proposed).** Cloudflare Web Analytics: cookieless, page views and referrers only. It does not count clicks on the Download button. Download counts come from the GitHub API (per asset) and stars from the repository, so the page needs no click tracking. The author confirms or removes analytics.
*   **Pro Discussion.** The GitHub Discussion must exist, with a category and a pinned post, before the page links to it. Its title, the candidate features and the exact wording of "not built, no price, no date, the app stays free and MIT" need the author's approval.
*   **Windows download test.** The author's own Windows PC showed no SmartScreen warning. SmartScreen only checks files that carry the "downloaded from the internet" mark, which a browser adds and which a copied, locally built, or `curl`/`gh` downloaded file may lack. It also weighs file reputation, which changes over time. The page therefore says the warning "may" appear, and the test is to download the zip from the Releases page in Edge or Chrome on a Windows PC, extract it in Explorer, and run `gophershell.exe`. The result sets the final wording.
*   **Screenshots and GIF (checked 2026-12-17).** All ten screenshots were read. They show invented data only: `acme.example` hostnames, private addresses (`10.0.2.15`, `192.168.1.x`) and documentation addresses (`203.0.113.10`, `198.51.100.7`). No real host or username appears. One item remains: `known-hosts.png` lists a `(hashed)` entry from `~/.ssh/known_hosts` with a partly visible key fingerprint, which may belong to a real host. It is a public key hash and low risk, but the author decides whether to keep that row. `main.png` shows an update popup for v0.9.1 while the current release is v0.11.0, so the plan retakes that image without the popup (manual step 7). The site does not use `known-hosts.png`. `docs/demo.gif` is 337 KB, which is small enough to ship as a GIF with a still frame for reduced motion. No video conversion is needed.
*   **"Read-only" import (resolved).** The review on 2026-12-17 confirmed that the three importers only read files or the registry and never write to them. The copy says "Imports never change the source".
*   **Author-supplied text.** The tagline and the short "why I built this" paragraph must come from the author.
*   **GitHub and Cloudflare secrets.** Creating the Cloudflare API token and the `SITE_DISPATCH_TOKEN` is a manual step in two places (see Manual setup in the implementation plan).

## Critical User Journeys (CUJs)

### CUJ 1: Windows user switches from MobaXterm

*   **Given**: A visitor on Windows 10 or 11 with a MobaXterm install, arriving from a Hacker News or Reddit post.
*   **When**: They open the page, read the first screen and click the Download button.
*   **Then**: The browser downloads `gophershell-<version>-windows-amd64.zip` from GitHub Releases, and a plain link to the Releases page sits beside the buttons. A note beside the button names the SmartScreen warning and the "More info, Run anyway" steps, and links to `SHA256SUMS`. The import section tells them MobaXterm bookmarks (SSH only) are detected automatically on Windows, that hosts, users and ports are imported and that passwords are not.

### CUJ 2: Linux user installs the app

*   **Given**: A visitor on Linux (amd64) with GTK 3 and WebKitGTK 4.1 possibly missing.
*   **When**: They click Download and then follow the page's three steps.
*   **Then**: They download `gophershell-<version>-linux-amd64.tar.gz`, extract it, and run `./install.sh` from the extracted folder. The page lists the package names for Arch and Debian or Ubuntu. The page does not offer a one-line `curl | sh` command.

### CUJ 3: Visitor on an unsupported platform

*   **Given**: A visitor on macOS, an arm64 machine, Android or iOS.
*   **When**: They open the page.
*   **Then**: Both builds are visible, and a plain message states that macOS, arm64 and mobile builds do not exist. The page offers GitHub and the changelog as the way to follow the project. No dead button appears.

### CUJ 4: A new release is published

*   **Given**: The author publishes a release on GitHub, and the release workflow finishes.
*   **When**: The `notify-site` job of the release workflow sends a repository dispatch event to the site repository, whose workflow builds and deploys the site.
*   **Then**: The site rebuilds, reads the new release, and updates the version number, the release date, the download links and the latest changelog entries. If an expected asset is missing from the release, the build fails and the previous version of the site stays live. A weekly scheduled rebuild covers a missed dispatch call.

### CUJ 5: Visitor with JavaScript disabled or a slow connection

*   **Given**: A browser with scripts blocked, or a failed script load.
*   **When**: They open the page.
*   **Then**: All content, both download buttons, the screenshots and the FAQ render. The only loss is that no download button is highlighted as the detected OS, and the tagline section shows its final text without the word by word reveal.

### CUJ 6: Visitor wants a Pro feature

*   **Given**: A visitor reads the Pro section near the bottom of the page.
*   **When**: They click the link.
*   **Then**: They reach a pinned GitHub Discussion that lists candidate features, says that Pro is not built and has no price or date, and says the app stays free and MIT. They can vote or comment with their GitHub account. The site stores nothing.

## Technical Plan (Architecture)

### Summary

`gophershell-web` is a new Git repository holding an Astro site with Tailwind styling. At build time, one data module reads the latest GitHub release and the app's `CHANGELOG.md`, and every section that shows a version, a download link or a changelog entry reads from that module. A GitHub Actions workflow in the site repository builds the site, tests it, and uploads the result to Cloudflare Pages with `wrangler`. Three events start that workflow: a push to `main`, a weekly schedule, and a `repository_dispatch` event that the app's `release.yml` sends after a release is published. The site has no server code, no database, no form, and no cookies.

```text
 app repo (devEJesus/gophershell)                 site repo (gophershell-web)
 ---------------------------------                ------------------------------------------
 push tag v*  -> build, test, package
              -> publish release (+ SHA256SUMS)
              -> job "notify-site"  ---- repository_dispatch: release-published --->
                                                  deploy.yml  (also: push to main, weekly cron)
                                                    1. npm ci, format check, astro check
                                                    2. unit tests (release data module, scan, OS rules)
                                                    3. astro build
                                                         src/data/release.ts calls
                                                         GitHub API  /releases/latest  (GITHUB_TOKEN)
                                                         and reads CHANGELOG.md of that tag from the app repo
                                                         -> fails the build if data or an asset is missing
                                                    4. scan for placeholders and banned phrases
                                                    5. Playwright checks against the built site
                                                    6. wrangler pages deploy dist  (Cloudflare secrets,
                                                       only when LAUNCH_READY is true, never on pull requests)
                                                         |
                                                         v
                                            Cloudflare Pages -> gophershell.edgardev.pt
 visitor browser: static HTML + CSS, three small bundled scripts, links to github.com release assets
```

### Release data module

One module, `src/data/release.ts`, is the only place that talks to GitHub. It runs during the build and returns a plain object:

*   **Input 1:** `GET https://api.github.com/repos/devEJesus/gophershell/releases/latest`, sent with the workflow's `GITHUB_TOKEN` so the shared 60 requests per hour limit does not apply. Fields used: `tag_name`, `published_at`, `html_url` and `assets[].name` and `browser_download_url`.
*   **Input 2:** the app repository's `CHANGELOG.md` at the release tag, so the text matches the release. The module keeps the released version and the two blocks below it. The file uses `## <version> — <date>` headings with `### Added`, `### Changed` and `### Fixed` lists. The module skips the empty `## Unreleased` block.
*   **Asset matching:** it finds exactly one asset named `gophershell-<tag>-windows-amd64.zip`, one named `gophershell-<tag>-linux-amd64.tar.gz`, and one named `SHA256SUMS`. The names are the same ones the app's self-update checks, so the pattern is stable.
*   **Output:** `{ tag, version, date, releaseUrl, releasesUrl, windows: { url, name }, linux: { url, name }, checksumsUrl, changelog: [...] }`.
*   **Failure rule:** if the API call fails, if any of the three assets is missing or duplicated, or if the changelog has no block for the released version, the build fails and prints which check failed. The deploy step does not run, so the previous site stays live. The workflow's failure notification is the signal to the author. Section components never fetch data themselves.
*   **Local development:** `npm run dev` uses the same module. Offline (`ASTRO_OFFLINE=1`, honoured only for `npm run dev`), it reads `src/data/release.sample.json`, which is marked as sample data and rejected by `astro build`. The exact signature, environment variables and parser rules are in item 4 of the implementation plan.

### Pages and components

*   `src/pages/index.astro` is the single landing page. It assembles section components in the order set by the brief: hero, import strip, problem and solution, tagline reveal, features with screenshots, three steps, download panel with limits, latest changes, FAQ, risk reversal, Pro, final download call to action, footer.
*   `src/pages/404.astro` is the custom not-found page. `src/pages/privacy.astro` is the short privacy note.
*   `src/layouts/Base.astro` holds `<head>` metadata (title, description, canonical, Open Graph and social tags, favicon links), the skip link, the navigation, the footer and the analytics switch.
*   `src/data/site.ts` holds fixed copy that is not release data: the repository URL, the Discussion URL, the FAQ entries, the feature entries, and the screenshot captions. The FAQ entries feed both the visible FAQ and a `FAQPage` JSON-LD block, so the two cannot disagree.
*   Hero, download panel and final call to action all read from the release data module through one `DownloadButtons.astro` component.

### Visual system

*   `src/styles/global.css` holds the design tokens from the `landing-page-design` skill: the text styles (`heading-1` to `caption-5`) as named classes built on Tailwind type scale steps, the spacing tokens, the allowed radius values, and the six allowed dark background colours. The values are listed under "Design values" in the implementation plan. Tailwind's default spacing and colour scales are not exposed, so an arbitrary value fails at review time because the class does not exist.
*   Fonts: Geist, loaded from files in the repository (an npm font package that ships the font files), not from Google Fonts. Geist Mono only for file names and commands.
*   Icons: Phosphor, as inline SVG chosen at build time. No icon font and no runtime icon script.
*   The one gradient allowed is the hero heading text. Backgrounds are flat.

### Client scripts

Three small scripts, each under about one screen of code, no framework, served as bundled files from `/_astro/`. A short inline script in `<head>` adds the class `js` to `<html>` only when `IntersectionObserver` exists and `prefers-reduced-motion` is not `reduce`. Every hidden or muted initial state applies only under `html.js`, so with scripts blocked, or with reduced motion, all content is visible:

1.  **OS highlight.** Reads `navigator.userAgentData?.platform` or `navigator.userAgent` and sets `data-os="windows|linux|other"` on `<html>` (Android, ChromeOS, iPhone and iPad give `other`). CSS highlights the matching build in every `DownloadButtons` instance. Without this script both builds look equal. It always runs.
2.  **Scroll reveal.** An `IntersectionObserver` adds a class once per section. The class moves the section 32 px up and fades it in over 600 to 800 ms on the base curve `cubic-bezier(0.22, 1, 0.36, 1)`. Under `prefers-reduced-motion: reduce`, only opacity changes.
3.  **Tagline reveal.** The server renders each word in its own `<span>`. An `IntersectionObserver` per word moves it from 30% opacity to full colour as it crosses a trigger line. Under `prefers-reduced-motion: reduce`, or with no script, the words render at full colour.

### Assets

*   Screenshots live in `src/assets/screenshots/` and go through Astro's image pipeline, which writes AVIF or WebP with `width` and `height` set. The page uses about six of the ten images. The privacy check from Open Questions applies before any image is copied in.
*   `demo.gif` (337 KB) is used as it is, inside a `<picture>` element whose `prefers-reduced-motion: reduce` source is a still frame (`demo-still.webp`). There is no poster and no extra script.
*   An Open Graph image (1200 by 630) is made once from a screenshot with `scripts/make-og.mjs` and committed as a static file. Favicons come from the app repository's icon files (see item 13).

### Hosting, headers and analytics

*   Cloudflare Pages project `gophershell` with the custom domain `gophershell.edgardev.pt`. The deploy is a direct upload from GitHub Actions, so Cloudflare's own Git build is not connected.
*   `public/_headers` is a static file. It sets a content security policy limited to the site's own origin plus the hash of the one inline `<head>` snippet, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and long cache lifetimes for `/_astro/*`. The exact policy is in item 14.
*   Analytics is one optional `<script>` for Cloudflare Web Analytics, behind a single constant in `site.ts`. It is off by default. Turning it on needs two edits: the constant in `site.ts` and the two analytics origins in `public/_headers`. The README says so.
*   `@astrojs/sitemap` writes `sitemap.xml`. `robots.txt` allows all.

### Pipeline details

*   **Site repository workflow** `.github/workflows/deploy.yml`: triggers are `push` to `main`, `pull_request` (checks only, no deploy), `schedule` (weekly, Mondays 06:00 UTC), `repository_dispatch` with type `release-published`, and `workflow_dispatch`. A `concurrency` group with `cancel-in-progress` cancels an older run. The deploy step runs only when the repository variable `LAUNCH_READY` is `true`. Secrets: `CLOUDFLARE_API_TOKEN` (scope: Cloudflare Pages edit for this account) and `CLOUDFLARE_ACCOUNT_ID`. The built-in `GITHUB_TOKEN` is enough for reading the public release.
*   **App repository change** in `.github/workflows/release.yml`: a new final job `notify-site` that needs the `release` job and sends the dispatch with `gh api repos/devEJesus/gophershell-web/dispatches -f event_type=release-published`. `GITHUB_TOKEN` cannot trigger a workflow in another repository, so this job uses a new secret `SITE_DISPATCH_TOKEN`: a fine-grained personal access token limited to the `gophershell-web` repository with Contents: Read and write, which is the permission the repository dispatch API needs. The token expires after at most one year, so the author sets a reminder. If the notify job fails, the release is already published, and the weekly schedule rebuilds the site.
*   **Checks before deploy:** unit tests for the release module (fixtures for a good release, a missing asset, a duplicate asset, a changelog gap, an API error); a build-time scan that fails on `[[author:` markers, `TODO`, `lorem`, `href="#"`, an empty Discussion link and the banned phrases, and skips the changelog region; Playwright runs against the built site at 390, 768 and 1280 px (no horizontal overflow, Download button visible in the first screen at 390 px, no console errors, skip link works); a link check over the built HTML, run as a Playwright test.

### Security and privacy notes

*   The site sends nothing to any server except the optional Cloudflare analytics beacon, and loads no third-party fonts or scripts.
*   Cloudflare and GitHub secrets exist only as repository secrets. The dispatch token can only trigger the site workflow. The Cloudflare token can only edit Pages.
*   Download links point to `github.com` release assets, so GitHub, not the site, serves the files. The page shows the `SHA256SUMS` link next to the buttons.

### Visual direction (revised 2026-12-17, supersedes the visual parts above)

After the first build the author found the page dated and generic. Over several rounds the author reviewed three directions side by side (a light page with a dark app, a page styled as a terminal, and a warm workshop with oversized type) and chose a combination of the last two. The visual system of the `landing-page-design` skill (Tailwind tokens, Geist, the six backgrounds, hero gradient, scroll reveals, tagline reveal, sticky tour) is no longer used. The `frontend-design` guidance replaced it. What the page is now:

*   **Palette.** Warm black `#131209`, panel `#1C1A10`, line `#34301F`, text `#F3EBDD`, dim text `#A79F8D`. Two accents: the icon's cyan `#1FC3E8` is the primary (the filled download button, the full width download band, the command prompts, list names, selection and the logo mark) and amber `#FFB020` is the secondary (command arguments, FAQ questions, link hover). The author compared cyan primary with amber primary and chose cyan primary.
*   **Type.** Archivo (condensed capitals for display headlines, regular for reading) and JetBrains Mono for everything command like. Both are self hosted npm font packages.
*   **Hero.** A three line condensed headline that rises in once on load (the only non user triggered motion on the page), one sentence and both download buttons below it, and the real application screenshot at full width. One download button is filled: the one for the visitor's operating system, or Windows when it is unknown.
*   **Sections, in order.** `ls features/` listing; four large statements with a screenshot each (production looks different, two shells and one command, jump hosts and port forwards, command palette); import (`import --list` with the exact scope per source behind a "what gets imported" disclosure, beside the cropped import dialog); `--trust` listing; `WHY.md` with the tagline and the author's paragraph; `--demo` with the GIF; a full width amber download band with the install commands; `--limits`; `--changes` with the latest changelog block; `--help` as the FAQ; `--remove` and `--pro`; footer.
*   **No cards.** Structure comes from rules, spacing and the command voice. Only product images are framed.
*   **Removed.** Tailwind, the Geist and Phosphor packages, the application illustration, the sticky tour, `reveal.js`, `tagline.js`, `nav.js` and `tour.js`. The only client script left is `os-highlight.js`.
*   `scripts/serve-dist.mjs` (a static server for the end to end tests, because `astro preview` runs in the background in this Astro version) and `scripts/mock-github.mjs` (a local stand in for the GitHub endpoints, to avoid the anonymous rate limit during local work) remain.

## Alternatives Considered

The author delegated these choices during brainstorming and approved them in review of this draft, so each rejection below reads "Rejected by author".

### Alternative A: Email form for the Pro waitlist

*   **Pros**: Collects a contact list the author owns. Can ask "which feature do you want most" in one step. Looks like a normal product page.
*   **Cons**: A static site has no place to store the emails, so it needs a hosted form service or a Cloudflare Pages Function with a database, spam protection and a deletion process. It brings GDPR duties for an author in Portugal: consent text, retention limits, a privacy page that names a data controller. It adds a second offer to a page with one action. It asks people for an email for a product that has no definition, price or date, which open source users tend to read as bait. Few signups are expected at this stage.
*   **Reason for Rejection**: Rejected by author: the cost in code, legal duty and trust is higher than the signal it returns. A pinned GitHub Discussion gives a public vote on candidate features without storing anything. A form can return when Pro has a definition.

### Alternative B: Fetch release data in the visitor's browser

*   **Pros**: No rebuild is needed after a release. The page is always current.
*   **Cons**: The page shows nothing useful without JavaScript. Each visitor's browser calls the GitHub API, so a failed call (rate limit, blocked domain, offline) is seen by the visitor and not by the author. The download buttons flicker from empty to filled. A missing asset is found by a visitor, not by a test.
*   **Reason for Rejection**: Rejected by author: the build-time module turns a missing asset or an API error into a failed deploy that the author sees, and the old site stays live. The rebuild cost is one workflow run.

### Alternative C: A redirect function for stable download URLs

*   **Pros**: A fixed link such as `/download/windows` that always points to the newest asset. The links in forum posts never go stale.
*   **Cons**: It needs server code (a Cloudflare Pages Function), which this design excludes. The function still has to look up the versioned asset name, so it depends on the same GitHub call at request time.
*   **Reason for Rejection**: Rejected by author: it adds runtime code and a runtime failure mode for a benefit the static links already give, because the weekly and release-triggered rebuilds keep the links current.

### Alternative D: A single link to the GitHub Releases page

*   **Pros**: Nothing can break, because there is no data module, no token and no rebuild. The simplest possible page.
*   **Cons**: The visitor needs one more click and must pick the right file from a list of assets. The page cannot show the current version, the release date or a changelog excerpt. It gives up the one-click Download that is the page's primary action.
*   **Reason for Rejection**: Rejected by author: a one-click download is the goal of the page. The Releases link stays beside the buttons as the fallback and as the place for older versions and checksums.

### Alternative E: Cloudflare Pages builds the site from the Git repository

*   **Pros**: Fewer files. No Cloudflare API token stored in GitHub. Preview URLs for branches. The build logs sit next to the hosting.
*   **Cons**: Tests do not gate the deploy unless they are added to the build command. The weekly rebuild needs a separate scheduler that calls a deploy hook. The GitHub token for the release API call is set by hand in the Cloudflare dashboard, and a leaked deploy hook URL lets anyone trigger rebuilds.
*   **Reason for Rejection**: Rejected by author: the author prefers that a failed test or a missing release asset stops the deploy, and wants the triggers (push, schedule, release) in one workflow file. The cost is two Cloudflare secrets and the `SITE_DISPATCH_TOKEN` to maintain.

### Alternative F: One OS-detected Download button

*   **Pros**: A clean first screen with one button. It matches the "one primary action" rule literally.
*   **Cons**: Detection is wrong for some visitors (a Linux user on a work Windows PC, a browser that hides its platform). The other build is hidden, and a visitor on macOS or arm64 gets a button that does not apply. With scripts disabled the button has no label.
*   **Reason for Rejection**: Rejected by author: both builds stay visible, and a script only highlights the likely one. The primary action stays "Download", and the first screen still has no competing call to action.

### Alternative G: Plain HTML and CSS with no build tool

*   **Pros**: No dependencies and nothing to update. Very small output.
*   **Cons**: The release data module needs a build step regardless. There is no image pipeline for sizes and formats, no component reuse for the three places that show download buttons, and no way to share one FAQ list between the visible FAQ and the JSON-LD block.
*   **Reason for Rejection**: Rejected by author: Astro with Tailwind adds a build step that is needed anyway and outputs plain static files. A React or Next.js site was not considered further, because the page needs no client state.

### Alternative H: A long page with the full conversion checklist

*   **Pros**: Follows the `landing-page-design` skill to the letter: twelve FAQ entries, testimonials, customer logos, a full comparison table.
*   **Cons**: There are no testimonials, logos or statistics to show, and the skill forbids inventing them. A padded FAQ and a comparison against MobaXterm would imply a parity the app does not have.
*   **Reason for Rejection**: Rejected by author: layout A stays, shortened. The page keeps the cheap, honest parts (404 page, meta tags, favicon, skip link, FAQ with five to eight real questions) and drops the sections that need proof the project does not have.

## Non-Functional Requirements

*   **Security and privacy.** The site stores no personal data and sets no cookies. Third-party requests are limited to the optional Cloudflare analytics script. Secrets are repository secrets with the smallest scope that works (see the Technical Plan). The page never claims the app is "safe" or "secure".
*   **Performance.** Pages are static HTML. Images have `width` and `height` so the layout does not shift, the GIF loads lazily, and the page has no JavaScript framework. There is no numeric performance budget in this design; Lighthouse is run once before launch and the author records the four scores.
*   **Accessibility.** Semantic landmarks, a skip link, visible focus rings, text contrast checked against the six allowed backgrounds, alt text on every meaningful image, and `prefers-reduced-motion` support.
*   **Rollout and rollback.** Cloudflare Pages keeps earlier deployments. A bad deploy is undone by promoting the previous deployment in the dashboard, or by reverting the commit and letting the workflow redeploy. A failed build never replaces the live site.

--------------------------------------------------------------------------------

### Future Improvements

*   **Pro waitlist form.** Return to an email form when Pro has a definition, a price and a date.
*   **Signed Windows build.** When the app is code signed, replace the SmartScreen note with a short "signed by" line.
*   **Live star and download counts.** Add them only if they are worth showing, and read them at build time.
*   **Documentation pages.** Add a docs section if users ask questions the FAQ cannot hold.
*   **Preview deployments.** Publish each pull request to a preview URL.

--------------------------------------------------------------------------------

## Detailed Implementation Plan

Tooling choices are fixed in this plan. The exact version of each package is read with `npm view <package> version` at scaffold time and recorded in `package-lock.json` and in the site README. Nothing in this design loads from a CDN.

### Phases

Each phase ends with `npm run build` passing.

1.  **Scaffold and tokens:** items 1, 2, 3, 7 and 19.
2.  **Release data module with tests:** items 4, 5 and 16.
3.  **Sections and assets:** items 6, 8, 9, 10, 11, 12, 13 and 14. Manual step 7 (retake `main.png`) comes first.
4.  **Tests and scan:** items 17 and 18.
5.  **Pipeline:** manual steps 1 to 4, then item 15.
6.  **App repository edits:** items 20 and 22. Item 21 waits until the site is live.
7.  **Launch checks:** manual steps 5, 6 and 8, then the Verification Plan, then manual step 9.

Until the author inputs exist (tagline, "why I built this", Discussion URL, privacy contact), the scan reports them and the deploy step in `deploy.yml` stays off. The deploy step has the condition `if: vars.LAUNCH_READY == 'true'`, so pushes run every check but do not deploy. The author sets the repository variable `LAUNCH_READY` to `true` after manual steps 5 and 6.

### Design values

These values come from the `landing-page-design` skill and are repeated here because a fresh implementer may not have the skill. If this list and the skill differ, the skill's current rules win and this list is corrected.

*   **Backgrounds (only these six):** `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`. Page background `#181818`. Cards `#1F1F1F`. Borders `#313131`.
*   **Text:** primary `#FFFFFF`, secondary `#9B9B9B`.
*   **Accent (author input):** cyan `#1FC3E8`, taken from `build/appicon.svg`. It is the filled primary button, links and the focus ring. Only this list changes if the accent changes.
*   **Spacing (only these):** 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80 and 96 px, named `spacing-0`, `spacing-25`, `spacing-50`, `spacing-75`, `spacing-100`, `spacing-200`, `spacing-300`, `spacing-400`, `spacing-500`, `spacing-600`, `spacing-700`, `spacing-800`, `spacing-900`, mapped to Tailwind `--spacing-*` theme variables.
*   **Radii:** only Tailwind values (`rounded-lg` 8 px, `rounded-xl` 12 px, `rounded-2xl` 16 px). A nested shape with a gap under 32 px gets the outer radius minus the gap, when the result is above 2.
*   **Allowed exceptions, stated once:** hero text maximum width 680 px, container maximum width 1152 px, navigation blur 12 px.
*   **Type:** the named text styles `heading-1` to `heading-6`, `title-1` to `title-5`, `body-1` to `body-6`, `button-lg` to `button-xsm` and `caption-1` to `caption-5`, built on Tailwind type scale steps exactly as the skill's table lists them.
*   **Motion:** curve `cubic-bezier(0.22, 1, 0.36, 1)`. Layout changes 500 ms, colour and opacity changes 300 ms. Only `transform` and `opacity` animate.
*   **Gradients:** only the hero heading text, `#FFFFFF` to `#9B9B9B`, left to right. The app logo is exempt.
*   **Fonts:** Geist only, plus Geist Mono for code, file names and commands. No italics and no weight above bold.
*   **Translucent navigation:** the skill (rule B7) allows a translucent, blurred navigation surface. It is the one exception to flat backgrounds.

### Copy rules and placeholders

*   Sentence case for headings and buttons. No hyphens inside sentences (rewrite the phrase). No orphaned last word (`text-wrap: balance` on headings, `text-wrap: pretty` on body text). No exclamation marks.
*   Banned phrases: "revolutionize", "supercharge", "cutting edge", "effortless", "transform your workflow", "take it to the next level", "harness the power", "world class". The full rules are in `/home/devejesus/.claude/skills/landing-page-design/SKILL.md`, and `scripts/scan-placeholders.mjs` holds the same list in one array.
*   Copy that must come from the author is written as the exact text `[[author: <name>]]`, for example `[[author: tagline]]`. The scan fails while any such marker is on the page.
*   Changelog text is quoted release text. It keeps its hyphens and is not scanned for filler words.

### Proposed copy (for the author to edit)

Items marked *author* must come from the author. Items marked *proposed* are drafts the author can change. The Pro ideas and the daily use statement come from the author's own statements in the brainstorming session on 2026-12-17.

| Element | Text |
| --- | --- |
| Page title | Gophershell, an SSH client for Linux and Windows |
| Meta description | Saved sessions, tabbed terminals and a files panel next to every terminal. Imports from OpenSSH, MobaXterm and PuTTY. Free and open source. |
| Hero heading | Your SSH servers, sorted into folders |
| Hero subheading | Gophershell keeps your sessions, terminals and server files in one window. Import what you already have from OpenSSH, MobaXterm or PuTTY. |
| Version format | `v0.11.0` (the release tag) |
| Download buttons | "Download for Windows (.zip)" and "Download for Linux (.tar.gz)". The button that matches the detected OS is filled with the accent colour. The other is outlined. With no match, both are outlined. |
| Links under the buttons | "All releases and older versions" and "SHA256 checksums" |
| SmartScreen note (under the Windows button) | Windows may show a SmartScreen warning because the app is not code signed yet. Choose More info, then Run anyway. Compare the file with the checksums if you want to check it. The Windows download test sets the final wording. |
| Unsupported platform message | Gophershell runs on Windows and Linux (amd64). There is no macOS or arm64 build. |
| Proof line | Free and open source under the MIT license. Used every day by its author. (author confirmed) |
| Problem paragraph (*proposed*) | Servers pile up across PuTTY sessions, MobaXterm bookmarks and entries in `~/.ssh/config`. Finding the right one and opening a shell, a file transfer and a second tab takes several tools. |
| Solution paragraph (*proposed*) | Gophershell puts your sessions in folders, opens them in tabs and shows the server's files next to the terminal. Bring your existing servers across with an import. |
| Tagline reveal | `[[author: tagline]]` (at least two lines, a benefit statement, Heading 2 with a 680 px maximum width) |
| "Why I built this" | `[[author: why]]` (three to five sentences, first person) |
| Import cards (see item 10) | per source, exact copy in item 10 |
| Features (five) | Saved sessions in folders with colours (`main.png`). Jump hosts and port forwards (`session.png`). Split view (`split.png`) and snippets (`snippets.png`). Command palette (`palette.png`). Import (`import.png`). Each has one outcome sentence taken from the README. Alt text is the caption plus the visible interface element. |
| Steps | Three headings: Download, Install, Import and connect. See item 10 for the exact commands. |
| Limits list | No X11 forwarding, RDP or VNC. Windows and Linux on amd64 only, no macOS. The Windows build is not code signed. Dragging files into the app does not work on Linux with Wayland yet, so use the upload buttons. Imports bring hosts and settings, not passwords. |
| Risk reversal | Free, MIT licensed, no account. To remove it: delete the program, delete its config folder (`~/.config/gophershell/` on Linux, `%AppData%\gophershell\` on Windows), and remove the saved passwords stored under "gophershell" in your system keyring. On Linux, `./install.sh --uninstall` removes the launcher entry. Check each path and the keyring name against `README.md` before publishing. |
| Pro block heading | Thinking about a Pro version |
| Pro block text | Ideas so far: sync between computers and an API for AI tools. Nothing is built, there is no price and no date. Gophershell stays free and MIT. Tell me what you would want. |
| FAQ (eight) | *Is it free?* Yes. MIT license, source on GitHub. *Where do my passwords go?* Saved passwords go to your operating system's keyring, never into Gophershell's files. *Why does Windows show a warning?* (the SmartScreen note). *Does it support X11, RDP or VNC?* No. *Which Linux libraries does it need?* GTK 3 and WebKitGTK 4.1, with the package names from item 10. *How do I update it?* Gophershell checks GitHub for a new release when it starts and offers to install it after checking the file against the published checksums. The check can be turned off in Settings. *Can I import from MobaXterm or PuTTY?* (the import cards). *Where do I report a problem?* GitHub Issues. |
| Footer credit | Built by Edgar Jesus. |
| Privacy contact | `[[author: contact]]` |
| Discussion URL | `[[author: discussion-url]]` (set in `src/data/site.ts`) |

### Target Files to Create/Modify

#### Site repository `gophershell-web` (new Git repository, public)

#### 1. `package.json`, `package-lock.json`, `.nvmrc`, `src/env.d.ts`, `vitest.config.ts` (Create)

*   **Type / Scope**: Node project files.
*   **Proposed Changes**: Dependencies: `astro`, `tailwindcss` version 4 with `@tailwindcss/vite` (CSS first, no `tailwind.config` file), `@astrojs/sitemap`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@phosphor-icons/core` (raw SVG files, weight `regular`). Dev dependencies: `vitest`, `@playwright/test`, `typescript`, `@astrojs/check`, `prettier`, `sharp`. Scripts: `dev`, `build`, `preview`, `check` (`astro check`), `format` (`prettier --check .`), `test` (Vitest), `test:e2e` (Playwright), `scan` (the placeholder scan). `.nvmrc` pins Node 22, the same major as the app's release workflow. Check each package name with `npm view` before locking it, and record the versions in the README.

#### 2. `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `.prettierrc` (Create)

*   **Type / Scope**: Tooling configuration.
*   **Proposed Changes**: `site: 'https://gophershell.edgardev.pt'`, static output, the sitemap integration, the Tailwind Vite plugin, and `build.inlineStylesheets: 'never'` so styles ship as files and the style policy needs no `unsafe-inline`. TypeScript in strict mode. `.gitignore` covers `node_modules`, `dist`, `.astro` and Playwright output.

#### 3. `src/styles/global.css` (Create)

*   **Type / Scope**: Tailwind theme and design tokens.
*   **Proposed Changes**:
    *   Remove Tailwind's default spacing and colour scales and expose only the values in "Design values".
    *   Define the named text styles as classes.
    *   Define the base easing, the `.reveal` and tagline word classes, the focus ring and the `prefers-reduced-motion` overrides.
    *   Apply every hidden or muted initial state only under `html.js`, so content shows without scripts.
    *   Load Geist and Geist Mono from the font packages with `font-display: swap`.

#### 4. `src/data/release.ts` (Create)

*   **Type / Scope**: Build-time data module.
*   **Proposed Changes**:
    *   **Signature:** `getRelease(options?: { fetch?: typeof fetch; apiBase?: string; repo?: string; token?: string })`. Defaults come from the environment variables `GITHUB_API_BASE` (`https://api.github.com`), `GITHUB_REPO` (`devEJesus/gophershell`) and `GITHUB_TOKEN`. Tests pass `fetch` and the other options, so they need no network.
    *   **Release:** call `GET <apiBase>/repos/<repo>/releases/latest`. Fields used: `tag_name`, `published_at`, `html_url`, `assets[].name`, `assets[].browser_download_url`.
    *   **Changelog:** fetch `https://raw.githubusercontent.com/<repo>/<tag>/CHANGELOG.md`, using the release tag so the text matches the release.
    *   **Version mapping:** `version` is `tag_name` without the leading `v`. The changelog block is the heading `## <version> — <date>`.
    *   **Assets:** exactly one asset each for `gophershell-<tag>-windows-amd64.zip`, `gophershell-<tag>-linux-amd64.tar.gz` and `SHA256SUMS`.
    *   **Output:** `{ tag, version, date, releaseUrl, releasesUrl, windows: { url, name }, linux: { url, name }, checksumsUrl, changelog: Array<{ version, date: string | null, sections: Array<{ title, items: string[] }> }> }`. `date` comes from the release's `published_at` for the top-level field and from each changelog heading for the blocks.
    *   **Parser:** a heading without an em dash and date (for example `## 0.6.0, 0.5.0`) is kept with `date: null`. The window is the released version and the two blocks below it. The empty `## Unreleased` block is skipped.
    *   **Failure:** throw a descriptive error when the API status is not 200, `tag_name` is missing, any asset count is not one, or the changelog has no block for the released version.
    *   **Offline mode:** `ASTRO_OFFLINE=1` is honoured only when `npm_lifecycle_event` equals `dev`. `astro build` never uses the sample.

#### 5. `src/data/release.sample.json` (Create)

*   **Type / Scope**: Offline development fixture.
*   **Proposed Changes**: A release object with `"sample": true`, used only by `npm run dev` with `ASTRO_OFFLINE=1`.

#### 6. `src/data/site.ts` (Create)

*   **Type / Scope**: Fixed copy and constants.
*   **Proposed Changes**: Repository URL, Releases URL, Discussion URL (`[[author: discussion-url]]` until it exists), the analytics switch (default off), FAQ entries as plain text, feature entries (title, outcome sentence, screenshot key, alt text), the limits list, and the author's tagline and "why I built this" text as `[[author: …]]` markers until supplied. Export `faqJsonLd` built from the FAQ entries.

#### 7. `src/layouts/Base.astro` (Create)

*   **Type / Scope**: Page shell.
*   **Proposed Changes**: `lang="en"`, `<title>`, description, canonical URL, Open Graph and Twitter tags using `public/og.png`, favicon links, the skip link, the main landmark, the optional analytics script behind the `site.ts` switch, and the three bundled scripts. A short inline script in `<head>` adds the class `js` to `<html>` only when `IntersectionObserver` exists and `prefers-reduced-motion` is not `reduce`. Its SHA-256 hash is in the CSP (item 14).

#### 8. `src/pages/index.astro` (Create)

*   **Type / Scope**: The landing page.
*   **Proposed Changes**: Call `getRelease()` once and pass the result to the sections in this order: Hero, ImportStrip, ProblemSolution, TaglineReveal, Features, Steps, DownloadPanel, Changes, Faq, RiskReversal, ProSection, FinalCta, Footer. JSON-LD blocks: `SoftwareApplication` with `name`, `applicationCategory: "DeveloperApplication"`, `operatingSystem: "Windows, Linux"`, `softwareVersion`, `license` (the MIT URL), `downloadUrl` and `offers: { price: "0", priceCurrency: "EUR" }`; and `FAQPage` from the `faqJsonLd` export of `site.ts`. Only facts present on the page go in the markup.

#### 9. `src/pages/404.astro`, `src/pages/privacy.astro` (Create)

*   **Type / Scope**: Secondary pages.
*   **Proposed Changes**: The 404 page uses the base layout, says the page was not found, and links to the home page and the Releases page. The privacy page names the author, states that the site sets no cookies and stores nothing, and states what the app's update check sends to GitHub: a request for the latest release with the header `User-Agent: gophershell/<version>`, no session data, and a switch to turn it off in Settings, About. It mentions the analytics script if enabled, and gives the contact address from `[[author: contact]]`. Re-read `update.go` before writing this text.

#### 10. `src/components/*.astro` (Create, one file per component)

*   **Type / Scope**: `Nav`, `Hero`, `DownloadButtons`, `ImportStrip`, `ProblemSolution`, `TaglineReveal`, `Features`, `Steps`, `DownloadPanel`, `Changes`, `Faq`, `RiskReversal`, `ProSection`, `FinalCta`, `Footer`, `Icon`.
*   **Proposed Changes**:
    *   `Nav`: a floating compact bar with a translucent blurred surface and links to Import, Download, FAQ and GitHub. The menu uses a `<details>` element, so without JavaScript it opens and closes with the browser's own disclosure behaviour. With JavaScript the toggle icon animates. The mobile menu is a full-height panel. Links rise 24 px and fade in 60 ms apart, capped at 400 ms.
    *   `Hero`: two columns at 1280 px, one column below 768 px. Left: heading (`heading-1`, maximum width 680 px, a line break after "Your SSH servers," that applies from 768 px up), subheading (680 px), `DownloadButtons`, proof line. Right: `demo.gif` in a rounded frame (outer radius 16 px, inner image 8 px, 8 px padding), through the `<picture>` mechanism in item 13. The heading text carries the gradient.
    *   `DownloadButtons`: renders the two platform buttons (with `data-testid="download-windows"` and `data-testid="download-linux"`), the "All releases and older versions" and "SHA256 checksums" links, the SmartScreen note under the Windows button, and the unsupported platform message. Used by `Hero`, `DownloadPanel` and `FinalCta`. The `data-os` attribute lives on `<html>`, and CSS selects `html[data-os="windows"]` and `html[data-os="linux"]`.
    *   `ImportStrip` (anchor `#import`): three source cards with exact copy.
        *   OpenSSH config: "Reads `~/.ssh/config` and the system config. Imports each named Host with its address, user, port, key file, jump hosts, port forwards, agent forwarding and proxy command. Wildcard hosts are skipped. Forwards Gophershell cannot run are listed as ignored."
        *   MobaXterm: "Reads `MobaXterm.ini`, found automatically on Windows and chosen with From file on Linux and on portable installs. Imports SSH bookmarks with their folders and key file paths. RDP, VNC and other bookmark types are skipped."
        *   PuTTY: "Windows only. Reads saved sessions from the registry. Imports SSH sessions with address, user, port and key file path. Default Settings is skipped."
        *   Under all three: "Passwords are not imported. Imports never change the source." The card uses `import.png`, captioned as showing OpenSSH and MobaXterm only. Before writing the copy, re-read `import_sshconfig.go`, `import_mobaxterm.go` and `import_putty.go` and correct any sentence the code contradicts.
    *   `ProblemSolution`: the two paragraphs from the copy table, with a link to `#import`.
    *   `TaglineReveal`: the author's tagline as per-word spans, `heading-2`, 680 px maximum width.
    *   `Features`: the five entries from the copy table, each with one screenshot, an outcome sentence and alt text.
    *   `Steps`: three headings. Download. Install: Linux requirements are GTK 3 (`gtk3` on Arch, `libgtk-3-0` on Debian and Ubuntu; check the name on Ubuntu 24.04 before publishing) and WebKitGTK 4.1 (`webkit2gtk-4.1` on Arch, `libwebkit2gtk-4.1-0` on Debian and Ubuntu). Commands: `tar -xzf gophershell-<tag>-linux-amd64.tar.gz`, `cd gophershell-<tag>-linux-amd64`, `./install.sh`. On Windows, unzip and run `gophershell.exe`; WebView2 is included in Windows 10 and 11. Import and connect.
    *   `DownloadPanel`: both builds side by side, requirements, the limits list, and the unsupported platform message.
    *   `Changes`: the newest block shown in full, the two older blocks behind `<details>`. Wrapped continuation lines are joined into one bullet. Backtick spans render as `<code>` in Geist Mono. `*emphasis*` renders as plain text. The output sits in an element with `data-scan-skip`. A link points to the full changelog.
    *   `Faq`: native `<details>` elements, no script, with the eight entries from `site.ts`.
    *   `RiskReversal`, `ProSection`, `FinalCta`: the text from the copy table. `FinalCta` has the heading "Get Gophershell {version}", the same `DownloadButtons` and the Releases link, nothing else.
    *   `Footer`: GitHub, Releases, Changelog, MIT license, privacy page and the author credit.
    *   `Icon`: wraps inline Phosphor SVG by name.
    *   **Deviations from the skill, recorded:** no terms page (no accounts, no payments, MIT software). No current section indicator in the navigation (one short page). Links and buttons have hover, active (`scale(0.98)`) and focus ring states.

#### 11. `src/scripts/os-highlight.js`, `reveal.js`, `tagline.js` (Create)

*   **Type / Scope**: Client behaviour, imported from `Base.astro` through Astro's script handling and served from `/_astro/`.
*   **Proposed Changes**:
    *   `os-highlight.js` always runs. It sets `data-os` on `<html>`. Rules in order: a user agent matching `/Android|CrOS|iPhone|iPad/` gives `other`; else `/Windows/` gives `windows`; else `/Linux|X11/` gives `linux`; else `other`.
    *   `reveal.js` and `tagline.js` run only when `IntersectionObserver` exists and `prefers-reduced-motion` is not `reduce`. Otherwise the class `js` is absent, the hidden states do not apply, and the content stays visible.
    *   No `scroll` event listeners.

#### 12. `src/assets/screenshots/` (Create: six images)

*   **Type / Scope**: Images.
*   **Proposed Changes**: Copy `main.png` (the retaken file from manual step 7), `import.png`, `session.png`, `split.png`, `snippets.png` and `palette.png` from the app repository. `known-hosts.png` is not used by the site.

#### 13. `public/demo.gif`, `public/demo-still.webp`, `public/og.png`, `public/favicon.ico`, `public/apple-touch-icon.png`, `public/favicon.svg` (Create)

*   **Type / Scope**: Static files served as they are.
*   **Proposed Changes**:
    *   `demo.gif` is copied unchanged from the app repository (337 KB).
    *   `demo-still.webp` is one mid-GIF frame: `ffmpeg -ss 00:00:04 -i demo.gif -frames:v 1 demo-still.webp`. The hero uses `<picture><source media="(prefers-reduced-motion: reduce)" srcset="/demo-still.webp"><img src="/demo.gif" loading="lazy" width height alt></picture>`. There is no poster and no extra script.
    *   `favicon.ico` is copied from `build/windows/icon.ico` in the app repository. `apple-touch-icon.png` (180 by 180) is resized from `build/linux/gophershell.png`. `favicon.svg` is copied from `build/appicon.svg` only if it stays legible at 32 px in a browser tab, and omitted otherwise.
    *   `og.png` (1200 by 630) is made once with `scripts/make-og.mjs` (using `sharp`): `#181818` background, `main.png` at the right, "Gophershell" in Geist at the left. The file is committed.

#### 14. `public/_headers`, `public/robots.txt` (Create)

*   **Type / Scope**: Cloudflare Pages headers and crawler rules.
*   **Proposed Changes**: Content security policy with analytics off: `default-src 'self'; script-src 'self' 'sha256-<hash of the head snippet>'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`. With analytics on, add `https://static.cloudflareinsights.com` to `script-src` and `https://cloudflareinsights.com` to `connect-src`, which edits `site.ts` and `_headers` together (the README says so). Other headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` with unused features denied. Cache rule: `/_astro/*` gets `Cache-Control: public, max-age=31536000, immutable`. A unit test checks that the hash in `_headers` matches the head snippet. `robots.txt` allows all and points to the sitemap.

#### 15. `.github/workflows/deploy.yml` (Create)

*   **Type / Scope**: CI and deploy workflow.
*   **Proposed Changes**:
    *   **Triggers:** `push` to `main`, `pull_request` (checks only), `schedule` with cron `0 6 * * 1` (Mondays 06:00 UTC), `repository_dispatch` with type `release-published`, `workflow_dispatch`.
    *   **Settings:** `concurrency: { group: deploy, cancel-in-progress: true }` and top-level `permissions: contents: read`.
    *   **Steps in order:** checkout, set up Node from `.nvmrc`, `npm ci`, `npm run format`, `npm run check`, `npm test`, `npm run build` (with `GITHUB_TOKEN` in the environment), `npm run scan`, install Playwright browsers, `npm run test:e2e`, then the deploy step.
    *   **Deploy step:** `cloudflare/wrangler-action` with `command: pages deploy dist --project-name gophershell --branch main`, the two Cloudflare secrets, and the conditions `github.event_name != 'pull_request'` and `vars.LAUNCH_READY == 'true'`.
    *   **Pinning:** actions are pinned by major tag, as the app repository does.
    *   **Failure alerts:** GitHub emails the author about failed runs by default (the README names the setting).

#### 16. `tests/release.test.ts` and `tests/fixtures/` (Create)

*   **Type / Scope**: Vitest unit tests for `release.ts`.
*   **Proposed Changes**: Fixtures for a complete release, a release with no Windows asset, a duplicate Linux asset, a missing `SHA256SUMS`, a changelog without the released version, and a non-200 response. Each case passes a fake `fetch` to `getRelease()`. Assert the output object for the good fixture and the error message for each bad one. Parser tests cover the `## <version> — <date>` heading, the `## 0.6.0, 0.5.0` heading with `date: null`, the `Unreleased` block, subsections, and joined wrapped bullets. A test covers the tag to version mapping.

#### 17. `tests/e2e/layout.spec.ts`, `tests/e2e/links.spec.ts`, `playwright.config.ts` (Create)

*   **Type / Scope**: Playwright tests against the built site.
*   **Proposed Changes**: `webServer` runs `astro preview` on port 4321. Projects: `mobile` (390 by 844), `tablet` (768 by 1024) and `desktop` (1280 by 800), each in a JavaScript enabled and a JavaScript disabled variant. Tests: no horizontal scroll; `[data-testid="download-windows"]` and `[data-testid="download-linux"]` are inside the first viewport at 390 by 844; no console errors; the skip link moves focus to the main landmark; images have non-empty alt text; with JavaScript disabled the buttons, FAQ and tagline text are present. Links: every internal link in `dist/` resolves (no external requests), and external links match the prefix `https://github.com/devEJesus/gophershell`.

#### 18. `scripts/scan-placeholders.mjs` and `tests/scan.test.ts` (Create)

*   **Type / Scope**: Build-time content scan and its test.
*   **Proposed Changes**: Read the built HTML in `dist/`, remove every `data-scan-skip` element, then fail on `[[author:`, `TODO`, `lorem` (whole word, any case), `href="#"`, an empty Discussion link, and the banned phrases (whole phrase, any case). Print the file and line of each hit. The test uses a fixture page with every failing pattern and a second fixture with a `data-scan-skip` region.

#### 19. `README.md`, `LICENSE` (Create)

*   **Type / Scope**: Repository documentation.
*   **Proposed Changes**: README: what the site is, how to run it (`npm run dev`, offline mode), how release data flows, the three secrets and the `LAUNCH_READY` variable and where to set them, how to turn analytics on (two places), how to roll back, that GitHub disables scheduled workflows after 60 days without repository activity (push a commit or run `workflow_dispatch`), and where the failure email setting is. `LICENSE`: MIT, matching the app, unless the author chooses otherwise.

#### App repository `gophershell` (existing)

#### 20. `.github/workflows/release.yml` (Modify)

*   **Type / Scope**: Release workflow.
*   **Proposed Changes**: Add a job `notify-site` with `needs: release` and `permissions: {}`. It has a step with `env: GH_TOKEN: ${{ secrets.SITE_DISPATCH_TOKEN }}` that runs `gh api repos/devEJesus/gophershell-web/dispatches -f event_type=release-published`. The job exits non-zero when the call fails, and a failure leaves the published release untouched.

#### 21. `README.md` (Modify)

*   **Type / Scope**: App documentation.
*   **Proposed Changes**: After the site is live, add the line `Website: https://gophershell.edgardev.pt` directly below the tagline paragraph and above the demo GIF.

#### 22. `docs/screenshots/main.png` (Modify)

*   **Type / Scope**: Screenshot.
*   **Proposed Changes**: Replace it with the retaken file from manual step 7, which shows no update popup, so the site and the README use one image. Fix the README alt text that mentions the update popup.

### Manual setup (no files, done by the author)

1.  Create the public GitHub repository `devEJesus/gophershell-web` and push.
2.  In Cloudflare, create the Pages project `gophershell` with direct upload (no Git connection), and add the custom domain `gophershell.edgardev.pt`.
3.  Create a Cloudflare API token limited to Cloudflare Pages edit, and note the account ID. Add them as the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the site repository.
4.  Create a fine-grained personal access token for `gophershell-web` only, with Repository permissions, Contents: Read and write. Set the maximum expiry (one year) and add a calendar reminder. Add it as `SITE_DISPATCH_TOKEN` in the app repository.
5.  Create and pin the Pro feedback Discussion in the app repository, and put its URL in `src/data/site.ts`.
6.  Supply the tagline, the "why I built this" text and a privacy contact address.
7.  Retake `docs/screenshots/main.png` without the update popup and save it in the app repository. Do this before phase 3.
8.  On a Windows PC that has never run Gophershell, download the zip from the Releases page in Edge or Chrome, extract it in Explorer, run `gophershell.exe`, and note what happens. The result sets the SmartScreen wording.
9.  Set the repository variable `LAUNCH_READY` to `true` in the site repository. Do this only after steps 5 and 6.

### Verification Plan

*   **Compilation/Build**: `npm run build` succeeds with a real release and fails with each bad fixture.
*   **Unit Tests**: `npm test` (Vitest) passes the release module, scan and OS rule tests.
*   **Static Analysis & Linting**: `npm run format` and `npm run check` (`astro check`, strict TypeScript) pass. `npm run scan` reports no marker, placeholder or banned phrase.
*   **Test Coverage Requirement**: every failure branch of `release.ts` and every pattern of the scan has a test. There is no numeric coverage target.
*   **E2E/Integration**: `npm run test:e2e` passes at the three viewports, with and without JavaScript. The deploy step runs only after all of the above succeed.
*   **Manual**: Lighthouse on the preview build. The author records the four scores in the commit message, and an accessibility score under 90 is fixed before launch. The Windows download test (manual step 8). A release dry run through `workflow_dispatch` on `deploy.yml` plus a manual `gh api repos/devEJesus/gophershell-web/dispatches -f event_type=release-published`. Never push a test tag to the app repository, because every installed Gophershell would offer it as an update. A smoke test of both real download links after the first deploy.

--------------------------------------------------------------------------------

<!-- Provenance: Indicates initial structural drafting via EGM. -->

*Drafted with EGM*
