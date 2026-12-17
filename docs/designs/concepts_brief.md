# Concept Brief: Gophershell landing site

**Author:** Edgar Jesus
**Date:** 2026-12-17
**Mode:** BRAINSTORM

## Reviewer status

| Reviewer | Status |
| --- | --- |
| egm-design | completed |
| egm-codebase-details | completed |
| egm-zoom-out | completed |
| egm-comprehension | completed |
| egm-implementation-readiness | completed |
| egm-structural | completed |
| egm-inventive-catalyst | completed |

Caveat: several reviewers did not open the CHANGELOG or the images. Nobody measured the size of demo.gif or looked at the screenshots for personal data.

## Overview

The concept is a one-page static site for Gophershell. It uses Astro and Tailwind in a dark theme and is hosted on Cloudflare Pages at a subdomain of edgardev.pt. Its job is to turn MobaXterm and PuTTY users into downloaders from GitHub Releases, with "bring your sessions with you" as the hook. It uses only real material: the screenshots, the demo GIF, the CHANGELOG and the author's daily use. A below-the-fold form asks for an email and the feature the visitor wants most, to shape a future Pro tier. Success means downloads and GitHub stars from the author's Hacker News and Reddit posts, plus awesome-wails PR #153.

Hosting cost is not a concern. All seven reviewers agree the idea is worth building. The risks are the waitlist form, the download links, claims that overstate the product, and the lack of proof.

## Analysis

### Facts that correct the brief (verified in the repo)

- **install.sh is not a release asset.** It sits inside the linux tar.gz. The release assets are the tar.gz, the zip and `SHA256SUMS`. The site must not link to `.../download/install.sh` or offer a `curl | sh` line. The honest flow is to download, extract, and run `./install.sh`.
- **Asset names contain the tag with a "v"**, for example `gophershell-v0.11.0-windows-amd64.zip`. No stable "latest" file URL exists. Only the Releases page URL is stable. The in-app updater also depends on these names and on `SHA256SUMS`, so they must not change.
- **PuTTY import is Windows only.** It reads the registry. Copy should say "PuTTY (Windows registry)".
- **MobaXterm import** is auto-detected on Windows only. On Linux or a portable install the user picks the file with "From file…". Only SSH bookmarks are imported, and folders are kept.
- **OpenSSH import** reads the user and system configs and lists concrete Host aliases. It skips wildcards.
- **import.png** shows OpenSSH and MobaXterm sources, not PuTTY. Do not caption it as showing all three.
- **Both builds are amd64 only.** There is no macOS and no arm64. Linux drag and drop does not work on Wayland. The README gives memory use as roughly 150 to 300 MB, "not measured since the memory work".
- **The update check contacts GitHub** at start. The README's wording is "sends nothing about you or your sessions". Do not write "never phones home" or "no telemetry" without checking the code.
- **Verified OK:** MIT licence, GTK 3 and WebKitGTK 4.1 requirement, the SmartScreen note, the one-click update with checksum verification, and all ten screenshots plus the GIF. The GIF's caption says "sample servers and data", so keep that note next to it.

### Merged findings

1. **Hierarchy of actions.** Download is the only primary action. Import is proof that answers the main objection and is not a button. The waitlist is a quiet, one-time, below-the-fold element that comes after the FAQ and risk reversal. The final CTA is identical to the hero Download.
2. **Waitlist form.** Reviewers raised the following:
   - A static site has no backend for it.
   - Storing emails brings GDPR duties for an author in Portugal: consent text, retention, deletion, a real privacy page.
   - Asking for a Pro tier that does not exist reads like bait-and-switch to the open source audience.
   - Expect few signups at this stage.
3. **Download links.** Options are (A) a build-time GitHub API fetch with a hard fallback to the Releases page, (B) a client-side fetch, which hits rate limits, and (C) a Pages Function redirect. The build needs a rebuild trigger on release (deploy hook or nightly cron). One data module should feed the hero, the download section, the changelog block and the final CTA.
4. **OS detection.** The page should work without JavaScript, with both builds visible. JS only picks the label of the primary button. Define what macOS, arm64 and mobile visitors see: a plain message, not a dead button.
5. **SmartScreen and trust.** Put a one-line note under the Windows download with the "More info, Run anyway" steps, plus the `SHA256SUMS` link and a plain "not code signed yet". The wording must be removed if signing arrives. Do not use the words "safe" or "secure" as claims.
6. **Proof.** There are no users, stats or testimonials, and the skill forbids inventing them. Stand-ins that are real: demo GIF, MIT licence with source link, release version and date, dated CHANGELOG cadence, "used daily by its author", checksums verified on update. Rule for stars: either show a live badge or hide it by a fixed threshold, never by hand. Do not claim an awesome-wails listing before PR #153 merges.
7. **Honest scope of claims.** Avoid "replace MobaXterm", "small", "fast", "lightweight", "native" and any memory number. Name MobaXterm and PuTTY only for import. Say plainly who it is for and not for: no X11, RDP, VNC or macOS.
8. **Import as the signature section.** Three source cards (OpenSSH config, MobaXterm.ini, PuTTY registry on Windows) with exact scope for each, read-only behaviour to be verified, and `import.png` beside the claim.
9. **Assets.** The GIF is probably heavy. Convert it to a muted looping MP4 or WebM with a poster. Use a still frame under reduced motion. Use about four to six screenshots, not ten. Process them with Astro images and set width and height. Review every image for real hostnames, users or IPs before publishing.
10. **Skill rules versus reality.** Waive the testimonial and logo sections. Treat hyphens in code, filenames and proper nouns as exempt, and rewrite prose ("open source"). Aim for 5 to 8 honest FAQ questions, not 12. Keep the tagline reveal as one small IntersectionObserver script with a reduced-motion fallback.
11. **Legal and privacy.** If the form stays, a real privacy page, versioned consent text, an unticked checkbox, a deletion contact, and the author's identity are required. Use self-hosted fonts, because Google Fonts leaks IPs. Prefer cookieless analytics or none, so no consent banner is needed. Legal wording needs the author's own sign-off.
12. **Operations.** A single maintainer launching on HN and Reddit has little support capacity. Put known limits in the FAQ and send bug reports to GitHub Issues.

### Section order (merged proposal)

Skip link and nav; hero (H1, one OS-aware Download, demo, proof line); import strip; short problem and solution; tagline reveal; 3 to 5 features with one real screenshot each; three steps (download, import, connect); full download panel (both builds, requirements, SmartScreen note, checksums); latest changelog entries; FAQ; risk reversal ("free, MIT, no account", only what is true); quiet Pro section; final Download CTA; footer (GitHub, Releases, Changelog, MIT, privacy line). The 404 and legal pages are separate routes.

## Goals vs. Non-Goals

**Goals**
- Get MobaXterm and PuTTY users to download the right build and try an import.
- Show only verifiable material and state limits openly.
- Keep one primary action and a static, fast, 390px-safe page.
- Learn which Pro feature people want, cheaply, without damaging trust.

**Non-Goals**
- Testimonials, logos, invented download or star counts, prices or dates for Pro.
- A MobaXterm feature comparison implying parity.
- A blog, a full changelog section, a light theme, or an English plus Portuguese site.
- A custom backend, a database beyond what the form strictly needs, or invasive analytics.
- A `curl | sh` installer line.

## Alternatives Weighed

| Question | Options | Reviewer leaning |
| --- | --- | --- |
| Pro feedback | (a) Drop the form; link a pinned GitHub Discussion or issue. (b) Hosted form service. (c) Pages Function with D1, Turnstile and honeypot. | Zoom-out: (a). Inventive: a vote with an optional email, plus the public thread. Readiness: (c) if kept. |
| Download links | Build-time fetch, client fetch, redirect Function, or plain Releases page | Build-time fetch with Releases fallback. Zoom-out: plain Releases link. |
| OS detection | JS-promoted primary button, or two plain buttons | Zoom-out: two plain buttons. Others: one detected button plus a visible alternate. |
| Stack | Astro and Tailwind, or plain HTML | Keep Astro and Tailwind. Add no React, MDX or heavy pipelines. Pure static output plus a `/functions` folder. |
| Layout | A (classic) or C (minimal) | A, kept short. |
| Skill checklist | Full, or trimmed | Keep cheap items (404, meta, favicon, og:image, skip link). Drop invented proof and padded FAQ. |

## Key Decisions & Staging for Next Steps

**Decisions taken (2026-12-17; the author delegated these choices, so each one is open to override)**
1. **Waitlist form: replaced.** No email form and no backend. The "Pro" block links to a pinned GitHub Discussion titled for Pro feedback, with a short list of candidate features (sync across computers, MCP API) to vote on. It states plainly: not built, no price, no date, and the app stays free and MIT. Reason: it removes the backend, the GDPR duties and the bait-and-switch risk, and still gives a demand signal. A form can return later once Pro has a definition.
2. **Download mechanism.** Build-time fetch of the latest release from the GitHub API through one data module. Hard fallback to the Releases page URL when the fetch fails or an asset name is missing, and the build fails loudly if an expected asset is absent. Rebuild trigger: a Cloudflare Pages deploy hook called from a final step of the app's `release.yml`, with a weekly scheduled rebuild as a backstop. The page works without JavaScript and shows both builds. JavaScript only highlights the visitor's OS.
3. **Subdomain.** `gophershell.edgardev.pt`. Assumed, not verified: whether `edgardev.pt` DNS is already on Cloudflare. If it is not, use a `*.pages.dev` address with `noindex` until DNS is sorted. The author must confirm this.
4. **Privacy and legal.** With no form and cookieless analytics (Cloudflare Web Analytics) or none, the page collects no personal data. A short privacy note in the footer is enough: it names the author, states what the update check sends to GitHub, and says the page sets no cookies. Self-hosted Geist fonts. No terms page.
5. **Importer facts (checked in `import_*.go`).** The three importers create sessions with host, user, port and name only. None of them reads a stored password; every imported session gets `AuthType: "password"` and the user is asked on connect. Copy may say "imports hosts, users and ports; it does not import passwords". The words "read-only" stay out of the copy until the author confirms them, because the code reading was not a full audit.
6. **Claims.** None of "replace MobaXterm", "small", "fast", "lightweight", "safe", "secure" or "no telemetry". Say what it does, name MobaXterm and PuTTY only for import, and list the limits in the FAQ.
7. **Launch plan.** Post a "Show HN" and Reddit posts (r/selfhosted, r/sysadmin, r/golang, r/linux) after the page, the Discussion and a verified Windows download from a different PC are in place. Do not claim an awesome-wails listing until PR #153 merges. Check that the screenshots show no real hostnames or IPs before publishing.

**Superseded by the design (`docs/designs/landing-site.md`)**
*   Decision 2 and finding 3: a failed fetch or a missing asset now fails the build and keeps the old site live. There is no fallback page. The Releases link always sits beside the buttons.
*   Decision 2: the site builds in GitHub Actions and deploys with `wrangler`. The app's `release.yml` sends a `repository_dispatch` event (`SITE_DISPATCH_TOKEN`) and does not call a Cloudflare deploy hook.
*   Finding 9: `demo.gif` is 337 KB, so it stays a GIF with a still poster.
*   Decision 4: the privacy text is a separate `privacy.astro` page linked from the footer.

**Original open list (superseded by the decisions above)**
1. Keep, defer or replace the waitlist form? If kept: backend, double opt-in or not, retention, and whether the author confirms that "sync" and "MCP API" are real intentions and that the current app stays free and MIT.
2. Download mechanism and the rebuild trigger (deploy hook added to the app's `release.yml`, or a nightly cron).
3. Exact subdomain, and whether edgardev.pt DNS is already on Cloudflare.
4. Legal identity and contact for the privacy page; whether a short terms page is wanted.
5. Verify in code before copy is written: importer handling of passwords and read-only behaviour, and the telemetry wording.

**Proposed build order**
1. Settle decisions 1 to 5.
2. Create the repo with locked Tailwind tokens, self-hosted Geist, base layout, meta and favicon.
3. Asset pipeline: privacy review of screenshots, GIF to video, image optimization.
4. Release data module with fallback and a build failure on a 404 asset.
5. Sections in the order above, each checked at 390px.
6. Form (only if kept): front end with no-JS fallback, then function, storage and spam protection.
7. Legal pages, 404, sitemap, canonical, JSON-LD, og:image, noindex on `*.pages.dev`.
8. Checks: Playwright at 390, 768 and 1280, link check, Lighthouse, grep for leftover placeholders.
9. DNS and custom domain, headers, analytics decision, deploy, smoke-test the real downloads.

**Author must supply:** the tagline, the "why I built this" paragraph, the SmartScreen screenshot if wanted, and the Pro commitment wording.

## Strongest objections

1. **The waitlist undermines the page and costs more than it returns.** It adds a second offer and a backend. It also adds GDPR obligations and a promise about a product that does not exist, which is risky with this audience. A pinned GitHub Discussion gives most of the same signal for free. If it stays, it must be small, labelled "not built, no price, no date", and state that the app stays free and MIT.
2. **The download path and the brief's own facts are wrong or fragile.** `install.sh` is not an asset. Versioned filenames break any hard-coded or "latest" file link. Without a single source of truth and a rebuild trigger, links and version text go stale or 404 at the moment of conversion, and the unsigned Windows build adds friction there.
3. **Overclaiming will be punished on HN and Reddit.** There is no proof to lean on. Statements like "replace MobaXterm", "small and fast", or import wording that ignores the Windows-only PuTTY and MobaXterm detection limits invite easy rebuttal. The page should instead state limits openly: no X11, RDP, VNC or macOS, unsigned Windows, Linux drag and drop.
