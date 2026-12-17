# Goldfish Annotated Review Report

Status: resolved on 2026-12-17. The first reply ("continue") applied no edits. A later reply ("fix and go on") applied all proposed fixes. Accepted fixes: 36. Contested: 0. Escalated: 0. Declined: 0. Unaddressed: 0. The accent colour `#1FC3E8`, the author-confirmed proof line and the approved Pro ideas were accepted with the batch.

**Target:** `/home/devejesus/Work/projects/gophershell-web/docs/designs/landing-site.md` (lines 258-433, plus three stale lines at 47, 60 and 85 that finding implementation-readiness-1-24 names)

**Source report:** `implementation_readiness_report.md` (36 findings: 3 Blocker, 20 Major, 13 Nit)

**Summary of suggestions:** 36 PROPOSE FIX, 0 CONTEST, 0 ESCALATE, 0 DECLINE. Every finding is valid. Where a fix needs a decision only the author can make, the item says so under "Author input".

**Author input needed (collected from the items below)**
1. Brand accent colour (item 2). Proposed: cyan `#1FC3E8`, taken from `build/appicon.svg`.
2. Proof line "Used every day by its author" (item 14). The author said so in the brainstorm. The proposal keeps it and marks it author-confirmed.
3. Pro feature ideas "sync between computers" and "an API for AI tools" (item 14). The author named both during brainstorming, so the proposal records them as approved. The author can still remove one.
4. Screenshot `main.png` (item 18). Proposed: retake it without the update popup.
5. Privacy contact address (item 14). The proposal lists it as an author task before launch.

## Prioritized Findings & AI Suggestions

### [Issue 1] [`egm-implementation-readiness`] - Severity: Blocker (id implementation-readiness-1-1)
*   **Affected Scope:** Lines 330-346 and 358 (Detailed Implementation Plan, item 10 and item 13)
*   **Discrepancy Description:** `Hero`, `ProblemSolution` and `FinalCta` are listed but have no specification. No component places `demo.gif`.
*   **Rationale:** The implementer would invent the three most important sections.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** The gap is real. The brief's section order and the copy table already hold most of the content.
*   ***Proposed Edit:***
    *   Location: item 10, component bullets.
    *   Change: add three bullets.
        *   `Hero`: two columns at 1280 px, one column below 768 px. Left: heading (Heading 1, max width 680 px, line breaks after "Your SSH servers," set by `<br>` hidden below 768 px), subheading (max width 680 px), `DownloadButtons`, proof line. Right: `demo.gif` inside a rounded frame (outer radius 16 px, inner image 8 px, 8 px padding). Gradient on heading text only, `#FFFFFF` to `#9B9B9B`.
        *   `ProblemSolution`: one section, two short paragraphs. Problem: sessions scattered across PuTTY, MobaXterm and `~/.ssh/config`. Solution: one window with folders, tabs and a files panel, with the import entry point linked to `#import`. Copy is in the copy table (new rows "Problem paragraph" and "Solution paragraph").
        *   `FinalCta`: heading "Get Gophershell {version}", the same `DownloadButtons`, the Releases link. No other content.
    *   Also add to the copy table: "Problem paragraph" and "Solution paragraph", each marked *proposed*.

### [Issue 2] [`egm-implementation-readiness`] - Severity: Blocker (id implementation-readiness-1-2)
*   **Affected Scope:** Line 298 (also lines 149, 266-278)
*   **Discrepancy Description:** `global.css` names colours, radii and the spacing mapping without values. The values live only in an external skill. The accent is undecided.
*   **Rationale:** A fresh implementer may not have the skill.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** The skill sits outside both repositories, so the plan must carry the values.
*   ***Proposed Edit:***
    *   Location: item 3 (`src/styles/global.css`).
    *   Change: replace the paragraph with a list. Backgrounds (only these): `#000000`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, `#131209`. Page background `#181818`, cards `#1F1F1F`, borders `#313131`. Text: primary `#FFFFFF`, secondary `#9B9B9B`. Accent (**author input**): `#1FC3E8`, used for primary button background, links and focus ring. Radii: only Tailwind values (`rounded-lg` 8 px, `rounded-xl` 12 px, `rounded-2xl` 16 px); nested radius = outer minus gap. Spacing: expose only tokens 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px, named `spacing-0` to `spacing-900` as in the skill (B2), mapped to the Tailwind `--spacing-*` theme variables. Allowed exceptions, stated once: hero text max width 680 px, container max width 1152 px, nav blur 12 px.
    *   Also add a sentence: "If the accent colour is changed, only this list changes."

### [Issue 3] [`egm-implementation-readiness`] - Severity: Blocker (id implementation-readiness-1-3)
*   **Affected Scope:** Lines 386, 264, 303, 341 (also 179)
*   **Discrepancy Description:** The placeholder scan fails on `{{host}}` and similar tokens in the 0.10.0 changelog block that `Changes` renders.
*   **Rationale:** The first real build is red, and later changelog text could also trip the word checks.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Confirmed: CHANGELOG lines 49-50 contain `{{host}}`, `{{user}}`, `{{port}}`, `{{name}}` and `{{?question}}`.
*   ***Proposed Edit:***
    *   Location: item 18 (`scripts/scan-placeholders.mjs`) and the copy table intro.
    *   Change: define a placeholder as the exact text `[[author: <name>]]` (for example `[[author: tagline]]`). The scan fails only on `[[author:`, `TODO`, `lorem` (whole word, case-insensitive), `href="#"`, an empty Discussion link, and the banned filler words (whole phrase, case-insensitive). `Changes` wraps its output in an element with `data-scan-skip`, and the scan removes that element before checking the filler words and `TODO`. `{{` is not scanned. The changelog text itself is never altered.

### [Issue 4] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-4)
*   **Affected Scope:** Lines 281-433
*   **Discrepancy Description:** The 22 items have no phases, though they depend on each other. `deploy.yml` is red until author inputs exist.
*   **Rationale:** The standard requires incremental phases that each leave a buildable state.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** The dependencies are real.
*   ***Proposed Edit:***
    *   Location: new subsection "Phases" before "Target Files to Create/Modify".
    *   Change: Phase 1, scaffold and tokens (items 1, 2, 3, 7, 19). Phase 2, data module with tests (items 4, 5, 16). Phase 3, sections and assets (items 6, 8, 9, 10, 11, 12, 13, 14). Phase 4, tests and scan (items 17, 18). Phase 5, pipeline: manual steps 1 to 4, then item 15. Phase 6, app repository edits (items 20 and 22; item 21 only after launch). Phase 7, launch checks. Each phase ends with `npm run build` passing. Until the author inputs exist (tagline, "why I built this", Discussion URL, privacy contact), `deploy.yml` has `if: vars.LAUNCH_READY == 'true'` on the deploy step, so pushes run tests but do not deploy. The author sets the repository variable `LAUNCH_READY` to `true` after manual step 6.

### [Issue 5] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-5)
*   **Affected Scope:** Lines 260, 288, 313, 349-351, 371
*   **Discrepancy Description:** Packages and versions are unpinned. The Tailwind major changes the file list. The pin style and the Cloudflare deploy mechanism are inconsistent.
*   **Rationale:** Impactful tooling decisions are left open.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The implementer should verify versions with `npm view` at scaffold time, but the choices must be made now.
*   ***Proposed Edit:***
    *   Location: item 1 and item 15.
    *   Change: Tailwind 4 (CSS first, `@tailwindcss/vite`, no `tailwind.config` file). Fonts: `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`. Icons: `@phosphor-icons/core` (raw SVG files), weight `regular`. Add `src/env.d.ts` and `vitest.config.ts` to the file list. Record the exact versions found with `npm view <package> version` in `package-lock.json` and in the README. Actions are pinned by major tag, as in the app repository. The deploy step uses `cloudflare/wrangler-action` with `command: pages deploy dist --project-name gophershell --branch main`. Delete "full commit SHA or" from the sentence.

### [Issue 6] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-6)
*   **Affected Scope:** Lines 303-308, 376, 422
*   **Discrepancy Description:** `getRelease()` takes no arguments, so tests cannot inject fixtures. Variable names, changelog source, tag mapping, output shape and parser rules are undefined.
*   **Rationale:** The module cannot be built or tested as written.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 4.
    *   Change: signature `getRelease(options?: { fetch?: typeof fetch; apiBase?: string; repo?: string; token?: string; changelogUrl?: string })`. Defaults from environment variables `GITHUB_API_BASE` (default `https://api.github.com`), `GITHUB_REPO` (default `devEJesus/gophershell`) and `GITHUB_TOKEN`. Changelog URL: `https://raw.githubusercontent.com/<repo>/<tag>/CHANGELOG.md`, using the release tag, so the changelog matches the release. Version: `tag_name` without the leading `v`; the changelog block is the heading `## <version> — <date>`. Output field `changelog`: array of `{ version, date, sections: [{ title, items: string[] }] }`, dates from the heading. Parser: a heading without an em dash and date (for example `## 0.6.0, 0.5.0`) is kept with `date: null`. Window: the released version and the two blocks below it. Offline mode: `ASTRO_OFFLINE=1` is honoured only when the environment variable `npm_lifecycle_event` equals `dev`.

### [Issue 7] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-7)
*   **Affected Scope:** Line 341 (also 264)
*   **Discrepancy Description:** No rules for rendering changelog bullets (wrapped lines, code spans, emphasis, length). Changelog hyphens and italics clash with the page rules.
*   **Rationale:** The 0.11.0 block has 12 long bullets.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 10, `Changes` bullet, and the copy rules sentence.
    *   Change: show the newest block fully, collapsed bullets of the two older blocks behind `<details>`. Join wrapped continuation lines into one bullet. Render backtick spans as `<code>` in Geist Mono. Render `*emphasis*` as plain text (no italics). Changelog text is exempt from the hyphen rule, because it is quoted release text, and is exempt from the filler word scan through `data-scan-skip`.

### [Issue 8] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-8)
*   **Affected Scope:** Lines 398, 415, 178
*   **Discrepancy Description:** The dispatch token permission, `GH_TOKEN` wiring, job permissions and expiry are not given.
*   **Rationale:** "The permission that allows repository dispatch" does not exist for fine-grained tokens.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The GitHub API for repository dispatch needs the Contents write permission on the target repository.
*   ***Proposed Edit:***
    *   Location: item 20 and manual step 4.
    *   Change: token permission: Repository permissions, Contents: Read and write, on `gophershell-web` only. Job `notify-site`: `needs: release`, `permissions: {}`, step `env: GH_TOKEN: ${{ secrets.SITE_DISPATCH_TOKEN }}`, command `gh api repos/devEJesus/gophershell-web/dispatches -f event_type=release-published`. The job exits non-zero on failure. Token expiry: set the maximum (one year), and add a calendar reminder; the weekly schedule rebuilds the site if the token fails silently.

### [Issue 9] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-9)
*   **Affected Scope:** Lines 371, 177, 178, 136
*   **Discrepancy Description:** Cron, concurrency, action name, `--branch`, permissions, schedule disabling, step order and failure notification are open or inconsistent.
*   **Rationale:** `deploy.yml` is the most failure-prone file in the plan.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 15 and the Technical Plan "Pipeline details" paragraph (line 177).
    *   Change: cron `0 6 * * 1` (Mondays 06:00 UTC). `concurrency: group: deploy, cancel-in-progress: true`. Top-level `permissions: contents: read`. Add a `pull_request` trigger that runs the checks and skips the deploy (`if: github.event_name != 'pull_request'` on the deploy step), and drop "never on pull requests". Step order: `npm run check`, `npm test`, `npm run build`, `npm run scan`, Playwright, deploy, which is also the order of the diagram (update the diagram). GitHub disables scheduled workflows after 60 days without repository activity, so the README tells the author to push a commit or run `workflow_dispatch` if no release happened in 60 days. GitHub emails the author on a failed workflow by default (setting: Actions notifications), and the README says so.

### [Issue 10] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-10)
*   **Affected Scope:** Lines 363-366, 350 (also 171-172, 311, 156, 125)
*   **Discrepancy Description:** No CSP text. `_headers` is static, but the text says an analytics switch changes it. "Inline, no bundle" conflicts with Astro's bundled scripts.
*   **Rationale:** The CSP depends on how scripts and styles ship.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 14 and the Technical Plan "Client scripts" and "Hosting" paragraphs (lines 125, 156, 171-172).
    *   Change: scripts are small bundled files served from `/_astro/` (not inline), and Astro is configured with `build.inlineStylesheets: 'never'`. One exception: a one-line inline script in `<head>` that adds the class `js` to `<html>`, allowed in the CSP by its SHA-256 hash, stored in `public/_headers` and checked by a unit test. CSP with analytics off: `default-src 'self'; script-src 'self' 'sha256-<hash>'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'`. With analytics on, add `https://static.cloudflareinsights.com` to `script-src` and `https://cloudflareinsights.com` to `connect-src`. Turning analytics on therefore edits two places (`site.ts` and `_headers`), and the README says so; remove the sentence that `_headers` follows the constant. Cache rule: `/_astro/*` gets `Cache-Control: public, max-age=31536000, immutable`.

### [Issue 11] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-11)
*   **Affected Scope:** Lines 351, 158, 76-80
*   **Discrepancy Description:** OS detection rules and the element that carries `data-os` are unspecified. Android and ChromeOS contain "Linux".
*   **Rationale:** The wrong build would be highlighted for those visitors, against CUJ 3.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 11 and the Client scripts paragraph.
    *   Change: set `data-os` on `<html>`. Rules, in order: if `userAgent` matches `/Android|CrOS|iPhone|iPad/` then `other`; else if it matches `/Windows/` then `windows`; else if it matches `/Linux|X11/` then `linux`; else `other`. `DownloadButtons` styles the matching button through `html[data-os="windows"]` and `html[data-os="linux"]`. The "other" case shows the unsupported-platform message (CUJ 3).

### [Issue 12] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-12)
*   **Affected Scope:** Lines 336, 278, 34, 58
*   **Discrepancy Description:** All three import cards carry one sentence that understates what the importers do. No step checks the scope against the code.
*   **Rationale:** The goal at line 34 requires exact scope per source.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid, and the reviewers confirmed the importers are read-only, which also closes the open question at line 58.
*   ***Proposed Edit:***
    *   Location: item 10, `ImportStrip`, and the limits row of the copy table.
    *   Change: per-card copy. OpenSSH config: "Reads `~/.ssh/config` and the system config. Imports each named Host with its address, user, port, key file, jump hosts, port forwards, agent forwarding and proxy command. Wildcard hosts are skipped. Forwards Gophershell cannot run are listed as ignored." MobaXterm: "Reads `MobaXterm.ini`, found automatically on Windows, chosen with From file on Linux and on portable installs. Imports SSH bookmarks with their folders and key file paths. RDP, VNC and other bookmark types are skipped." PuTTY: "Windows only. Reads saved sessions from the registry. Imports SSH sessions with address, user, port and key file path. Default Settings is skipped." All three: "Passwords are not imported. Imports never change the source." The limits row says only: "Imports bring hosts and settings, not passwords." Add an implementation step: before writing the copy, re-read `import_sshconfig.go`, `import_mobaxterm.go` and `import_putty.go` and correct any sentence the code contradicts. Update the line 58 open question to "Resolved: the importers are read-only (reviewed 2026-12-17)".

### [Issue 13] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-13)
*   **Affected Scope:** Lines 272, 335, 418 (also 31, 56)
*   **Discrepancy Description:** Button labels, the SmartScreen wording, the macOS message, the version format and the primary button styling are undefined. The goal of "one primary button" conflicts with two buttons.
*   **Rationale:** `DownloadButtons` is used in three places.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: copy table and item 10, `DownloadButtons`.
    *   Change: version format `v0.11.0` (the tag). Buttons: "Download for Windows (.zip)" and "Download for Linux (.tar.gz)". The button that matches `data-os` is filled with the accent colour and the other is outlined; with no match, both are outlined. Text links below: "All releases and older versions" and "SHA256 checksums". Under the Windows button: "Windows may show a SmartScreen warning because the app is not code signed yet. Choose More info, then Run anyway. Compare the file with the checksums if you want to check it." (the final wording is confirmed by the Windows download test). Unsupported platform message: "Gophershell runs on Windows and Linux (amd64). There is no macOS or arm64 build." Update goal line 31 to "one primary action: Download, shown as two buttons of equal size, one per platform".

### [Issue 14] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-14)
*   **Affected Scope:** Lines 273, 277, 279, 313, 328, 338-340, 416
*   **Discrepancy Description:** FAQ answers, feature entries, captions, alt text, Steps text, 404 and privacy text and the footer credit are missing. Line 273 is not checkable from the repository. Line 277 names Pro ideas that need approval.
*   **Rationale:** The implementer would write facts about the product.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The daily-use line is the author's own statement from the brainstorming session (2026-12-17), so it stays, marked author-confirmed. Both Pro ideas came from the author in the same session.
*   ***Proposed Edit:***
    *   Location: copy table (extend) and `site.ts` item.
    *   Change: add rows to the copy table. FAQ answers drawn only from the README: *Is it free?* "Yes. MIT license, source on GitHub." *Where do my passwords go?* "Saved passwords go to your operating system's keyring, never into Gophershell's files." *Why does Windows show a warning?* (the SmartScreen text above). *X11, RDP, VNC?* "No." *Which Linux libraries?* GTK 3 and WebKitGTK 4.1 with package names (see item 15). *How do I update it?* "Gophershell checks GitHub for a new release when it starts and offers to install it, after checking the file against the published checksums. The check can be turned off in Settings." *Can I import?* (the import copy). *Where do I report a problem?* "GitHub Issues." Features (five): Saved sessions in folders with colours; Jump hosts and port forwards; Split view and snippets; Command palette; Import, each with one outcome sentence taken from the README and the screenshot map `main`, `session`, `split` plus `snippets`, `palette`, `import`. Mark "Used every day by its author" *author-confirmed*, and the Pro text *approved by author during brainstorming*. Author tasks before launch: tagline, "why I built this", privacy contact (placeholders `[[author: tagline]]`, `[[author: why]]`, `[[author: contact]]`). Alt text for each image is the caption plus the visible UI element, written at build time and reviewed by the author. Footer credit: "Built by Edgar Jesus." Move the Discussion URL to `[[author: discussion-url]]` in `site.ts` so the scan reports it.

### [Issue 15] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-15)
*   **Affected Scope:** Lines 339-340
*   **Discrepancy Description:** GTK 3 package names, WebView2, extract commands and the folder name are missing. The step count differs from CUJ 2.
*   **Rationale:** The implementer would invent package names.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The README gives only the WebKitGTK names.
*   ***Proposed Edit:***
    *   Location: item 10, `Steps`.
    *   Change: Linux requirements: GTK 3 (`gtk3` on Arch, `libgtk-3-0` on Debian and Ubuntu; check the name on Ubuntu 24.04 before publishing) and WebKitGTK 4.1 (`webkit2gtk-4.1` on Arch, `libwebkit2gtk-4.1-0` on Debian and Ubuntu). Commands: `tar -xzf gophershell-<tag>-linux-amd64.tar.gz`, `cd gophershell-<tag>-linux-amd64`, `./install.sh`. Windows: unzip and run `gophershell.exe`; WebView2 is included in Windows 10 and 11. Steps become five short lines under three headings: Download, Install, Import and connect. CUJ 2 says "follow the page's three steps", which matches the three headings.

### [Issue 16] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-16)
*   **Affected Scope:** Lines 343, 335
*   **Discrepancy Description:** "Deleting the program and its config folder" is incomplete according to the README (keyring, launcher entry, session logs).
*   **Rationale:** A removal claim must be complete.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 10, `RiskReversal`.
    *   Change: replace the text with "Free, MIT licensed, no account. To remove it: delete the program, delete its config folder (`~/.config/gophershell/` on Linux, `%AppData%\gophershell\` on Windows), and remove the saved passwords stored under 'gophershell' in your system keyring. On Linux, `./install.sh --uninstall` removes the launcher entry." Add: "Verify each path and the keyring service name against README.md before publishing."

### [Issue 17] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-17)
*   **Affected Scope:** Lines 353-361 (also 164, 166)
*   **Discrepancy Description:** Favicons, the og image and the poster have no method, sizes or tools. A GIF has no `poster` attribute.
*   **Rationale:** The implementer cannot reproduce these files.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. `build/linux/gophershell.png` and `build/windows/icon.ico` exist in the app repository and read better at small sizes than the 1024 px SVG.
*   ***Proposed Edit:***
    *   Location: item 12, item 13, and the Assets paragraph (line 164 to 166).
    *   Change: favicons: `favicon.ico` copied from `build/windows/icon.ico`; `apple-touch-icon.png` (180 by 180) resized from `build/linux/gophershell.png`; `favicon.svg` copied from `build/appicon.svg` only if it stays legible at 32 px in a browser tab, otherwise omitted. The logo is exempt from the no-gradient rule. `og.png` (1200 by 630): created once by the author or by `scripts/make-og.mjs` (using `sharp`), on `#181818`, with `main.png` at the right and "Gophershell" in Geist at the left; committed as a static file. Demo: no poster file. Use `<picture><source media="(prefers-reduced-motion: reduce)" srcset="demo-still.webp"><img src="/demo.gif" loading="lazy" width height alt></picture>`, where `demo-still.webp` is one mid-GIF frame extracted with `ffmpeg -ss 00:00:04 -i demo.gif -frames:v 1`. Replace "poster" everywhere. This needs no script, so the count of three scripts holds.

### [Issue 18] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-18)
*   **Affected Scope:** Lines 353, 356, 405-408
*   **Discrepancy Description:** The `main.png` retake is both a site task and an app task, and the author must do it. The `known-hosts.png` note contradicts the file count.
*   **Rationale:** An AI implementer cannot retake a screenshot, and the order of the items matters.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: items 12 and 22, manual setup.
    *   Change: decision: retake `main.png` without the update popup (so it does not age). It becomes manual step 8, done before item 12. Item 22 then only says "replace `docs/screenshots/main.png` with the retaken file and fix the README alt text, which mentions the update popup". Remove every mention of `known-hosts.png` from the plan (the site does not use it). Move the decision about its hashed row to the "Open Questions" section only. Item 12 reads: "six images and `demo-still.webp`".

### [Issue 19] [`egm-implementation-readiness`] - Severity: Major (id implementation-readiness-1-19)
*   **Affected Scope:** Lines 376-381 (also 179, 422, 424)
*   **Discrepancy Description:** No link checker tool, selectors, Playwright server config, tests for the scan and client scripts, or `prettier` script.
*   **Rationale:** The test plan cannot be executed as written.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: items 1, 17, 18 and the Verification Plan.
    *   Change: `playwright.config.ts` starts `astro preview` on port 4321 as `webServer`, with projects `mobile` (390 by 844), `tablet` (768 by 1024), `desktop` (1280 by 800), each with a JavaScript-enabled and a JavaScript-disabled variant. Download button selector: `[data-testid="download-windows"]` and `[data-testid="download-linux"]`. Link checking: a Playwright test that crawls internal links in `dist/` and requests none externally; external links are only pattern-checked (`github.com/devEJesus/gophershell` prefix). Add Vitest tests for `scan-placeholders.mjs` (a fixture HTML with each failing pattern and one with the `data-scan-skip` region), for the OS rules (table of user agents including Android and CrOS) and for the tag-to-version mapping. Add `"format": "prettier --check ."` and run it in CI before `check`.

### [Issue 20] [`egm-codebase-details`] - Severity: Major (id codebase-details-1-1)
*   **Affected Scope:** Lines 351, 158-160, 134
*   **Discrepancy Description:** The guard wording is wrong for `os-highlight.js`, and hidden initial states would hide content when JavaScript is off.
*   **Rationale:** This breaks CUJ 5.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. It is the same mechanism as in Issue 10.
*   ***Proposed Edit:***
    *   Location: item 11 and the Client scripts paragraph.
    *   Change: hidden and muted initial states apply only under `html.js`. The `<head>` snippet from Issue 10 adds the class `js`. Without JavaScript, all text shows at full colour and sections are visible. Replace the guard sentence with per-script rules: `os-highlight.js` always runs; `reveal.js` and `tagline.js` run only when `IntersectionObserver` exists and `prefers-reduced-motion` is not `reduce`; otherwise they do nothing and the content is visible (they never add the hidden state).

### [Issue 21] [`egm-codebase-details`] - Severity: Major (id codebase-details-1-2)
*   **Affected Scope:** Line 427
*   **Discrepancy Description:** A test tag would publish a real release that installed apps offer as an update.
*   **Rationale:** `update.go` reads `/releases/latest`.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. `release.yml` also has no `workflow_dispatch`.
*   ***Proposed Edit:***
    *   Location: Verification Plan, "Manual" bullet.
    *   Change: replace "publish a test tag or use `workflow_dispatch`" with "run `deploy.yml` through `workflow_dispatch`, and send a manual dispatch with `gh api repos/devEJesus/gophershell-web/dispatches -f event_type=release-published`. Never push a test tag to the app repository, because every installed Gophershell would offer it as an update."

### [Issue 22] [`egm-codebase-details`] - Severity: Major (id codebase-details-1-3)
*   **Affected Scope:** Line 278
*   **Discrepancy Description:** "Does not work between panes" is narrower than the README.
*   **Rationale:** The page must repeat only what the README says.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: copy table, "Limits list".
    *   Change: replace the sentence with "Drag and drop of files does not work on Linux with Wayland yet; use the upload buttons." Update the same phrase in the Problem section (line 25) and Goals (line 33) if it appears there.

### [Issue 23] [`egm-style`] - Severity: Major (id style-1-1)
*   **Affected Scope:** Lines 264, 386
*   **Discrepancy Description:** The banned filler words and the hyphen rule are enforced but never listed.
*   **Rationale:** The reader cannot check compliance.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. The list is in the skill (rule B8).
*   ***Proposed Edit:***
    *   Location: copy table intro and item 18.
    *   Change: name the phrases: "revolutionize", "supercharge", "cutting edge", "effortless", "transform your workflow", "take it to the next level", "harness the power", "world class". Add: the full rules are in `/home/devejesus/.claude/skills/landing-page-design/SKILL.md`, and `scan-placeholders.mjs` holds the same list in one array.

### [Issue 24] [`egm-implementation-readiness`] - Severity: Nit (id implementation-readiness-1-20)
*   **Affected Scope:** Lines 313, 344, 386, 403, 413-415
*   **Discrepancy Description:** The scan fails while the Discussion URL is empty, so manual step 5 must come first.
*   **Rationale:** Order of work.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Covered by the phase gate in Issue 4.
*   ***Proposed Edit:***
    *   Location: manual setup.
    *   Change: add "Steps 5 and 6 must be done before `LAUNCH_READY` is set to `true`".

### [Issue 25] [`egm-implementation-readiness`] - Severity: Nit (id implementation-readiness-1-21)
*   **Affected Scope:** Line 328
*   **Discrepancy Description:** The privacy page omits the `User-Agent` header and the opt-out.
*   **Rationale:** The page must be complete about what the app sends.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid, `update.go` is the source.
*   ***Proposed Edit:***
    *   Location: item 9.
    *   Change: add "The request carries the header `User-Agent: gophershell/<version>`. The check can be turned off in Settings, About" and a verification step: "Re-read `update.go` before writing the privacy text."

### [Issue 26] [`egm-implementation-readiness`] - Severity: Nit (id implementation-readiness-1-22)
*   **Affected Scope:** Lines 334, 337, 345
*   **Discrepancy Description:** Terms link, current-section indicator, interaction states, tagline style and the menu rise are not planned.
*   **Rationale:** Deviations from the skill should be recorded.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid and cheap.
*   ***Proposed Edit:***
    *   Location: item 10.
    *   Change: add one bullet "Deviations from the landing-page skill": no terms page (no accounts, no payments, MIT software); no current-section indicator (one short page); links and buttons have hover, active (`scale(0.98)`) and focus-ring states; `TaglineReveal` uses Heading 2 with a 680 px maximum width; the mobile menu links rise 24 px as the skill says.

### [Issue 27] [`egm-implementation-readiness`] - Severity: Nit (id implementation-readiness-1-23)
*   **Affected Scope:** Lines 313, 323-324 (also 144)
*   **Discrepancy Description:** JSON-LD fields are missing and the wording of "present in the data" is wrong.
*   **Rationale:** Structured data needs specific fields.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 8.
    *   Change: `SoftwareApplication` fields: `name`, `applicationCategory: "DeveloperApplication"`, `operatingSystem: "Windows, Linux"`, `softwareVersion`, `license` (MIT URL), `downloadUrl`, `offers: { price: "0", priceCurrency: "EUR" }`. `FAQPage` uses the `faqJsonLd` export from `site.ts`. Change "present in the data" to "present on the page".

### [Issue 28] [`egm-implementation-readiness`] - Severity: Nit (id implementation-readiness-1-24)
*   **Affected Scope:** Line 398 (conflicts with lines 47, 60, 85)
*   **Discrepancy Description:** Earlier sections still describe the superseded Cloudflare deploy hook and "one added step".
*   **Rationale:** The document contradicts itself.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid. It is also the contradiction the author settled in Step 6.
*   ***Proposed Edit:***
    *   Location: lines 47, 60, 85.
    *   Change: line 47: "...beyond one added job (`notify-site`) in `release.yml` that triggers a site rebuild." Line 60: replace the Cloudflare deploy hook bullet with "**GitHub secrets.** Creating the Cloudflare API token and `SITE_DISPATCH_TOKEN` is a manual step in two places." Line 85: "The workflow's last step calls the Cloudflare Pages deploy hook" becomes "The `notify-site` job sends a repository dispatch event to the site repository, whose workflow builds and deploys the site."

### [Issue 29] [`egm-codebase-details`] - Severity: Nit (id codebase-details-1-4)
*   **Affected Scope:** Line 403
*   **Discrepancy Description:** The README link has no exact location or text.
*   **Rationale:** Precision.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item 21.
    *   Change: "Add the line `Website: https://gophershell.edgardev.pt` directly below the tagline paragraph and above the demo GIF, after the site is live."

### [Issue 30] [`egm-style`] - Severity: Nit (id style-1-2)
*   **Affected Scope:** Lines 288, 349-351 (also 260)
*   **Discrepancy Description:** Package descriptions are vague.
*   **Rationale:** Name the packages.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Resolved by Issue 5.
*   ***Proposed Edit:***
    *   Location: items 1 and 11.
    *   Change: use the names from Issue 5 everywhere.

### [Issue 31] [`egm-style`] - Severity: Nit (id style-1-3)
*   **Affected Scope:** Line 298
*   **Discrepancy Description:** `global.css` obligations are one dense paragraph.
*   **Rationale:** Readability.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Resolved by Issue 2, which turns the paragraph into a list.
*   ***Proposed Edit:***
    *   Location: item 3.
    *   Change: see Issue 2.

### [Issue 32] [`egm-style`] - Severity: Nit (id style-1-4)
*   **Affected Scope:** Line 334 (conflicts with line 152 and goal line 36)
*   **Discrepancy Description:** The nav is described as translucent and blurred, which seems to conflict with "flat dark backgrounds". The no-script mechanism is not named.
*   **Rationale:** Consistency.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** The first half does not need a change: skill rule B7 describes the navigation resting state as "a translucent surface over a background blur". Only the no-script mechanism needs naming.
*   ***Proposed Edit:***
    *   Location: item 10, `Nav`.
    *   Change: replace "an anchor-based fallback" with "a `<details>` element: without JavaScript, the menu opens and closes with the browser's own disclosure behaviour". Add "the translucent nav surface is the one allowed exception to flat backgrounds (skill rule B7)" next to line 152.

### [Issue 33] [`egm-style`] - Severity: Nit (id style-1-5)
*   **Affected Scope:** Lines 398, 403
*   **Discrepancy Description:** "fails loudly" has no measurable meaning and "Not before." is a fragment.
*   **Rationale:** Style.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: items 20 and 21.
    *   Change: "The job exits non-zero when the call fails, and a failure leaves the published release untouched." and "...after the site is live."

### [Issue 34] [`egm-style`] - Severity: Nit (id style-1-6)
*   **Affected Scope:** Lines 413-415, 418 (also 56)
*   **Discrepancy Description:** "Another Windows PC" is ambiguous and the secrets have no names in step 3.
*   **Rationale:** Precision.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: Manual setup.
    *   Change: step 3: "Add them as the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in the site repository". Step 7: "on a Windows PC that has never run Gophershell".

### [Issue 35] [`egm-style`] - Severity: Nit (id style-1-7)
*   **Affected Scope:** Lines 424, 427 (also 242)
*   **Discrepancy Description:** The Lighthouse check has no pass criterion.
*   **Rationale:** A check that cannot fail is not a check.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: Verification Plan, "Manual" bullet and Non-Functional Requirements.
    *   Change: "The author records the four Lighthouse scores in the pull request or commit message. No score blocks the launch, and a score under 90 in accessibility is fixed before launch."

### [Issue 36] [`egm-style`] - Severity: Nit (id style-1-8)
*   **Affected Scope:** Lines 283, 391
*   **Discrepancy Description:** The licence default is stated twice.
*   **Rationale:** State a fact once.
*   ***AI Suggestion:*** PROPOSE FIX
*   ***Justification:*** Valid.
*   ***Proposed Edit:***
    *   Location: item header (line 283) and item 19 (line 391).
    *   Change: keep the statement in the item 19 `LICENSE` bullet and remove it from the header.
