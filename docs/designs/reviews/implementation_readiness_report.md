# Goldfish Review Report

**Target:** `/home/devejesus/Work/projects/gophershell-web/docs/designs/landing-site.md` (lines 258-433, "Detailed Implementation Plan" to end of file)

**Verdict:** Not ready. An implementer could not build the site from the plan alone without making impactful visual, copy, tooling and pipeline decisions.

## Reviewer Status

| Reviewer | Status |
| --- | --- |
| `egm-implementation-readiness` | completed |
| `egm-codebase-details` | completed |
| `egm-style` | completed |

## Counts

| Severity | Count |
| --- | --- |
| Blocker | 3 |
| Major | 20 |
| Nit | 13 |

Ids use the form `<reviewer>-1-<n>`. When two reviewers found the same issue, the finding carries the id of the first reviewer and lists the others under "Reviewer Lens".

## Verified claims (these hold, no action)

- Node 22 (line 288) matches `release.yml`. The job names `build` and `release` exist, so `needs: release` (line 398) is valid.
- The app repository pins actions by major tag (`@v7`, `@v8`, `@v3`).
- Asset names `gophershell-<tag>-windows-amd64.zip`, `gophershell-<tag>-linux-amd64.tar.gz` and `SHA256SUMS` match `update.go` and `release.yml`. The Linux archive contains `install.sh`.
- Import platform scope (line 336) is correct. OpenSSH is read on Windows and Linux. MobaXterm auto-detects on Windows only. PuTTY is Windows only. All three importers are read-only, which resolves the open question at line 58.
- `import.png` shows only OpenSSH (3) and MobaXterm (2). `main.png` shows the "v0.9.1 is available / you have v0.8.0" popup.
- `CHANGELOG.md` headings follow `## 0.11.0 — 2026-12-16`, with `### Added`, `### Changed` and `### Fixed`.
- Not verified: the 337 KB size of `demo.gif`, and the privacy of the screenshots other than `main.png` and `import.png`.

## Prioritized Findings (Blockers -> Major -> Nits)

### Blockers

#### implementation-readiness-1-1 - Hero, ProblemSolution and FinalCta are unspecified, and no component places the demo - Severity: Blocker
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 330-346 (list at line 332), line 358
* **Discrepancy Description:** Line 332 lists `Hero`, `ProblemSolution` and `FinalCta`, but lines 334-346 give none of them a bullet. The plan does not say which image is the hero visual, how the hero is laid out, or where the proof line sits. `ProblemSolution` has no copy. Line 358 copies `demo.gif` to `public/`, but no component embeds it. The skill's hero rules (680 px heading cap, meaningful line breaks, gradient on the heading text) are not assigned to any component.
* **Rationale & Recommendation:** The implementer would have to invent the most important sections. Add a specification for each of the three components: layout, which asset, the copy and where the demo appears.

#### implementation-readiness-1-2 - Design tokens are referenced but not stated - Severity: Blocker
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** line 298 (also lines 149, 266-278)
* **Discrepancy Description:** `global.css` is to hold "the six dark background colours, text and accent colours, and the allowed radius values", with no values. The six hex values, the hero gradient (#FFFFFF to #9B9B9B) and the type scale live only in the external skill. The skill defines no text or accent colours, so the brand accent is an undecided design choice (the icon's cyan `#1FC3E8` / `#007D9C` is a candidate). Mapping of spacing tokens to Tailwind class names is unspecified. Needs the plan itself has (680 px hero cap, container widths, blur) have no token, and the exceptions are not named.
* **Rationale & Recommendation:** The skill sits outside both repositories, so a fresh implementer may not have it. Inline the values, choose the accent, state the spacing-to-class mapping, and list the allowed token exceptions.

#### implementation-readiness-1-3 - The placeholder scan fails on real changelog content - Severity: Blocker
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 386, 264, 303, 341 (also line 179)
* **Discrepancy Description:** The scan fails on `{{` in the built HTML. `Changes` renders the newest three changelog blocks (0.11.0, 0.10.0, 0.9.0). `CHANGELOG.md` lines 49-50 (0.10.0) contain `{{host}}`, `{{user}}`, `{{port}}`, `{{name}}` and `{{?question}}`. `npm run scan` fails on the first real build, and the pipeline stays red until 0.10.0 leaves the window. The same applies to `TODO`, `lorem` and banned filler words appearing in future changelog text, because the scan reads built HTML (lines 383-386).
* **Rationale & Recommendation:** Decide one rule: scan only authored templates, exempt the changelog region, escape the tokens, or use an explicit marker such as `{{tagline}}`. State how a placeholder is written (the plan never says), and make the word checks whole-word with a defined case.

### Major

#### implementation-readiness-1-4 - No phases or stable checkpoints - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 281-433
* **Discrepancy Description:** The plan is a flat list of 22 items with real dependencies: components need `release.ts` and `site.ts`, item 22 must precede item 12's copy of `main.png`, item 20 needs the secret and site repository, item 21 needs the site live, and the SmartScreen wording (line 335) needs manual step 7. `deploy.yml` (line 371) runs on every push to `main` while the scan fails until author inputs (tagline, "why I built this", Discussion URL, privacy contact) exist, so every push is red.
* **Rationale & Recommendation:** The standard requires incremental phases that each leave a buildable state. Define phases (scaffold and tokens, data module with tests, sections, pipeline, app-repository edits, launch) and state how author inputs gate the first deploy.

#### implementation-readiness-1-5 - Dependencies and versions are left to the implementer - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`, `egm-style`)
* **Affected Scope:** lines 260, 288, 313, 349-351, 371
* **Discrepancy Description:** "Current stable release of each", "Tailwind and its Astro or Vite integration", "a self-hosted Geist font package" and "the package that exposes raw SVG files" are unpinned. The Tailwind major changes the approach (v4 CSS-first with `@tailwindcss/vite`, no config file; v3 needs `tailwind.config.mjs`, which is not in the file list). Missing from the file list: `src/env.d.ts` and `vitest.config.*`. The Phosphor icons and weight are not chosen. Line 371 offers "full commit SHA or major tag" and "the Cloudflare action" next to `wrangler pages deploy`, which are different mechanisms. The claim of "matching how the app repository pins its actions" is true only for major tags.
* **Rationale & Recommendation:** Name exact packages and major versions, fix the pin style to "major tag, as the app repository does", and choose one Cloudflare deploy mechanism.

#### implementation-readiness-1-6 - `release.ts` is not implementable or testable as written - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`, `egm-style`)
* **Affected Scope:** lines 303-308, 376, 422
* **Discrepancy Description:** `getRelease()` takes no arguments, so tests cannot inject fixtures, yet line 422 says the build "fails with each bad fixture". Environment variable names for API URL, repository and token are not given (only `ASTRO_OFFLINE=1` is named, line 308). The changelog fetch URL (raw URL or contents API, `main` or the release tag) is undecided; fetching from `main` can differ from the tagged release. The tag `v0.11.0` versus heading `0.11.0` mapping is only implied. The shape of `changelog: [...]` (fields, date source: `published_at` or changelog) is undefined. The `## 0.6.0, 0.5.0` heading (CHANGELOG.md line 131) has no date and no em dash, and the parser behaviour is unspecified. How "the command is dev" is detected is not stated.
* **Rationale & Recommendation:** Specify the variable names (once, in item 4), fetch URL, mapping, output shape, parser rules and an injection mechanism (injectable fetch or base URL). Start the changelog window at the released version.

#### implementation-readiness-1-7 - `Changes` rendering rules are missing - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** line 341 (also line 264)
* **Discrepancy Description:** The 0.11.0 block alone has 12 long, wrapped bullets with backticks and `*emphasis*`. The plan says "plain lists" and gives no rule for continuation lines, inline code, links or italics, or how much of each block is shown. Verbatim changelog text carries hyphens ("full-screen", "minimum-contrast") that the plan's no-hyphen rule forbids, and italics the skill forbids.
* **Rationale & Recommendation:** State the parser and rendering rules, and state that code spans, file names and changelog text are exempt from the hyphen rule (or stripped).

#### implementation-readiness-1-8 - Dispatch token and `notify-site` job are under-specified - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 398, 415, 178
* **Discrepancy Description:** "The permission that allows repository dispatch events" does not exist for fine-grained PATs. `POST /repos/.../dispatches` needs Contents: Read and write on `gophershell-web`. `gh api` needs `env: GH_TOKEN: ${{ secrets.SITE_DISPATCH_TOKEN }}`, which is not stated. Fine-grained PATs expire (maximum one year), and a silent expiry makes `notify-site` fail after the release is published. The workflow already has `contents: write` and the plan does not say whether the job narrows permissions.
* **Rationale & Recommendation:** Name the permission, the `GH_TOKEN` wiring and the job permissions, and record the expiry with a reminder.

#### implementation-readiness-1-9 - `deploy.yml` leaves several decisions open - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`, `egm-style`)
* **Affected Scope:** lines 371, 177, 178, 136
* **Discrepancy Description:** The weekly cron expression, the concurrency group name and `cancel-in-progress` value are not given (line 177's "cancels an older queued run" is not default GitHub behaviour). The Cloudflare action is not named or pinned. `--branch main` is not set, so a direct-upload project may treat the deploy as a preview. Scheduled workflows are disabled after 60 days without repository activity, which silently removes the safety net for a missed dispatch. "Never on pull requests" is redundant because no `pull_request` trigger exists (line 177), and the step order (`check`, `test`, `build`, `scan`, e2e) does not match the diagram at lines 113-124. Who is notified of a failed `repository_dispatch` run is unstated.
* **Rationale & Recommendation:** Give the cron, concurrency settings, action name and pin, branch flag and permissions block. Align the step order with the diagram, document or mitigate schedule disabling, and either add a PR check trigger or drop the sentence.

#### implementation-readiness-1-10 - `_headers` and the CSP are unspecified and conflict with the script design - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 363-366, 350, 171-172, 311, 156, 125
* **Discrepancy Description:** No CSP text is given. `_headers` is a static file in `public/`, but line 172 says turning analytics off removes its CSP entry through a `site.ts` constant, which a static file cannot read. Line 350 says scripts use "Astro's script handling" (bundled external modules), while lines 125 and 156 say "inline, no bundle". The CSP differs for `'self'` versus hashes or `unsafe-inline`, and Astro or Tailwind inline styles need a `style-src` decision. Cloudflare analytics origins (`static.cloudflareinsights.com`, `cloudflareinsights.com`) and the cache rule path (`/_astro/*`) are not given.
* **Rationale & Recommendation:** State the CSP, `build.inlineStylesheets`, the script handling, and generate `_headers` from `site.ts` or drop the constant link.

#### implementation-readiness-1-11 - OS detection rules and the `data-os` target are unclear - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness`
* **Affected Scope:** lines 351, 158, 76-80
* **Discrepancy Description:** Android user agents contain "Linux" and ChromeOS contains "CrOS", so an unspecified match would highlight the Linux build for those visitors, contradicting CUJ 3. `data-os` is set "on the download panel", but `DownloadButtons` is also used in `Hero` and `FinalCta`.
* **Rationale & Recommendation:** Give exact match rules and say which element carries the attribute.

#### implementation-readiness-1-12 - Import copy is not exact per source and has no verification step - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`, `egm-style`)
* **Affected Scope:** lines 336, 278, 34, 58
* **Discrepancy Description:** All three cards get "hosts, users and ports come across and passwords do not". The code and `import.png` show more. OpenSSH skips wildcard `Host` entries and imports ProxyJump, forwards, ForwardAgent, IdentityFile and ProxyCommand, and lists unsupported forwards as ignored. MobaXterm imports SSH bookmarks only (RDP and VNC skipped), keeps folders and imports key file paths; the portable edition needs "From file". PuTTY imports SSH sessions only, skips "Default Settings" and imports key file paths. The limits list (line 278) repeats the same sentence. The plan has no step to check per-source scope against `import*.go`.
* **Rationale & Recommendation:** Write the exact copy per card, or state deliberately that the card is a summary, and add a verification step. The goal at line 34 requires exact scope per source.

#### implementation-readiness-1-13 - Download button copy, primary button and Windows test order are undefined - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness`
* **Affected Scope:** lines 272, 335, 418, 31, 56
* **Discrepancy Description:** The copy table has one primary button text but `DownloadButtons` renders two buttons plus Releases and `SHA256SUMS` links. Labels, the SmartScreen note, the macOS and arm64 message and the `{version}` format (`v0.11.0` or `0.11.0`) are absent. The note depends on manual step 7 with no place in a sequence. Goal line 31 says one primary button, yet the first screen carries two buttons and two links, and the highlight style is undefined.
* **Rationale & Recommendation:** Provide all labels and fallback SmartScreen wording now (the README has it: "Windows protected your PC; More info, Run anyway"), and say how the primary is distinguished.

#### implementation-readiness-1-14 - Large amounts of copy are left to the implementer or unapproved - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-style`, `egm-codebase-details`)
* **Affected Scope:** lines 273, 277, 279, 313, 328, 338-340, 416
* **Discrepancy Description:** Missing: eight FAQ answers (line 313 says plain text, yet only questions exist at line 279 and the answers carry factual claims such as keyring storage, update check and library names), feature titles and outcome sentences, captions, alt text, Steps text, 404 and privacy text, and footer credit. `Features` takes "three to five entries" from "candidate entries", so the implementer picks features and the screenshot mapping. Line 273 ("Used every day by its author") is not checkable from the repository and conflicts with the checkable-claims goal (lines 13, 33). Line 277 names concrete Pro ideas that line 55 says need author approval but is not marked as pending. `site.ts` holds the tagline (line 313) while the Discussion URL is hand-entered (line 416).
* **Rationale & Recommendation:** Supply the copy or mark it as an author task with a gate. Reword line 273 to something verifiable ("Built and maintained by its author") or mark it for author confirmation, and mark line 277 as pending approval.

#### implementation-readiness-1-15 - Linux and Windows requirements and the install steps are incomplete - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 339-340
* **Discrepancy Description:** The README gives only `webkit2gtk-4.1` (Arch) and `libwebkit2gtk-4.1-0` (Debian and Ubuntu). No GTK 3 package names appear anywhere (`release.yml` has only the build dependency `libgtk-3-dev`), so the implementer would invent them. WebView2 (included in Windows 10 and 11) is not mentioned. A minimum glibc or distro claim is unverified (builds run on `ubuntu-24.04`). The exact `tar -xzf` and `cd` commands and the extracted folder name `gophershell-v<ver>-linux-amd64` are absent. CUJ 2 says "three steps" including extract and install, but `Steps` is download, import, connect.
* **Rationale & Recommendation:** State exact package names, commands and folder name, mention WebView2, and reconcile the step count with CUJ 2.

#### implementation-readiness-1-16 - The RiskReversal claim is incomplete and already contradicted by the README - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`, `egm-style`)
* **Affected Scope:** line 343, line 335
* **Discrepancy Description:** "Remove it by deleting the program and its config folder" is left for later verification, which the build scan does not enforce. The README already shows it is incomplete. Saved passwords stay in the OS keyring (service `gophershell`), the config folder is `~/.config/gophershell/` or `%AppData%\gophershell\` (a legacy `goterm` folder may exist), session logs may be in a user-chosen folder, Linux has `./install.sh --uninstall` for the launcher entry, and Windows removes `gophershell.exe.old` on next start.
* **Rationale & Recommendation:** Write the final sentence now from the README and drop the deferred check, or add an explicit verification step.

#### implementation-readiness-1-17 - Derived binary assets have no method - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 353-361, 164, 166
* **Discrepancy Description:** Favicon SVG, ICO and apple-touch-icon "derive from `build/appicon.svg`", a 1024 px file with gradients, a drop-shadow filter and large margins that reads poorly at 16 px. No sizes (16, 32, 48, 180) or tool are given. Ready sources are not mentioned (`build/appicon.png`, `build/linux/gophershell.png`, `build/windows/icon.ico`). The site's "no gradient" rule needs a logo exception. `og.png` has no composition, tool or text. `demo-poster.webp` "from the first frame" would be the empty welcome screen, and no tool or frame is named. A GIF has no `poster` attribute, click-to-load would be a fourth script (line 156 allows three), and a still under reduced motion needs a `<picture media>` source or similar.
* **Rationale & Recommendation:** Name sources, sizes, tools, the poster frame and the poster-plus-GIF mechanism.

#### implementation-readiness-1-18 - Screenshot work contradicts itself and belongs to the author - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`, `egm-style`)
* **Affected Scope:** lines 353, 356, 405-408
* **Discrepancy Description:** Line 356 copies `main.png` "retaken or cropped", while item 22 retakes it in the app repository so site and README share one image. The popup sits bottom right over the files panel, so a crop would cut the panel. Retaking is an author task that an AI implementer cannot do, and it must precede item 12. The retake offers two options ("with the update popup showing the current version or without") with no preference, and it leaves the README alt text ("and the update popup") stale. Lines 356 and 408 ask for a decision on `known-hosts.png` that the plan says it does not use, so the write allowlist is incomplete if that file changes, and line 353 ("six images, plus `demo-poster.webp`") conflicts with that note.
* **Rationale & Recommendation:** Move the retake to Manual setup, pick one outcome, state the decision on `known-hosts.png` once (README only, or only if added later), and update the alt text.

#### implementation-readiness-1-19 - Test plan gaps - Severity: Major
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 376-381, 179, 422, 424
* **Discrepancy Description:** The "link checker over the built HTML" (line 179) has no tool or file. Line 381 checks internal links and that release links start with `.../releases/`, but gives no selectors or test ids, and Discussion, repository and CHANGELOG links are not release links. Missing: Playwright `webServer` configuration (`astro preview`), per-viewport and JavaScript-disabled projects, the selector for the Download button at 390 px (and a viewport height for "first viewport"), tests for `scan-placeholders.mjs`, multi-line changelog bullets, the tag-to-version mapping, the client scripts (OS rules, reduced motion, no-script `Nav`). `prettier --check` has no script or CI step.
* **Rationale & Recommendation:** Add the missing test definitions and scripts.

#### codebase-details-1-1 - Scripts and the no-JavaScript requirement conflict - Severity: Major
* **Reviewer Lens:** `egm-codebase-details`
* **Affected Scope:** lines 351, 158-160, 134
* **Discrepancy Description:** Line 351 says every script guards on `IntersectionObserver` and `prefers-reduced-motion` "and does nothing otherwise", which is wrong for `os-highlight.js` and contradicts line 159 (reveal under reduced motion changes opacity only). If the muted or hidden initial state of reveal and tagline sections is plain CSS, visitors with JavaScript disabled or reduced motion see hidden content, violating CUJ 5.
* **Rationale & Recommendation:** State the mechanism (for example a `js` class set by an inline head script, with hidden states applied only under that class) and fix the guard wording per script.

#### codebase-details-1-2 - The release dry run would publish a real release - Severity: Major
* **Reviewer Lens:** `egm-codebase-details`
* **Affected Scope:** line 427
* **Discrepancy Description:** "Publish a test tag" on the app repository creates a real public release. `release.yml` triggers only on `push: tags: v*` with no `workflow_dispatch`. The test release would become "latest", and every installed Gophershell (`update.go` `CheckUpdate` and `newerVersion`) would offer it as an update.
* **Rationale & Recommendation:** Use a draft or prerelease, or run `deploy.yml` through `workflow_dispatch` and a manual `repository_dispatch` curl, and say so.

#### codebase-details-1-3 - The Wayland drag-and-drop wording is not supported by the README - Severity: Major
* **Reviewer Lens:** `egm-codebase-details`
* **Affected Scope:** line 278
* **Discrepancy Description:** The README says only "Drag and drop works through Wails on Windows. On Linux (WebKitGTK, Wayland) it does not work yet; use the upload buttons." "Between panes" is the plan's own narrowing, and the README also lists session-to-folder drag, which is in-page.
* **Rationale & Recommendation:** Use the README wording or verify the narrower claim. Otherwise the checkable-claims goal (line 33) is broken.

#### style-1-1 - The banned filler words and the hyphen rule are enforced but never listed - Severity: Major
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** lines 264, 386
* **Discrepancy Description:** Line 264 says "none of the banned filler words" and "no hyphens inside sentences", and line 386 makes the scan fail on "the banned filler words from the skill", but the plan never lists them or points to the skill path. A reader cannot tell whether the copy complies or what the scan checks.
* **Rationale & Recommendation:** Name the list in one line or reference the skill file path.

### Nit

#### implementation-readiness-1-20 - The Discussion URL is empty until created, so nothing deploys until manual step 5 - Severity: Nit
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-style`)
* **Affected Scope:** lines 313, 344, 386, 403, 413-415
* **Discrepancy Description:** The scan fails the build while the Discussion URL is empty, so step 5 must precede the first deploy.
* **Rationale & Recommendation:** Add the ordering note, or add a flag that hides the Pro link.

#### implementation-readiness-1-21 - The privacy page omits the `User-Agent` header and the opt-out, and its claim is unverified - Severity: Nit
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-style`)
* **Affected Scope:** line 328
* **Discrepancy Description:** The update check also sends `User-Agent: gophershell/<version>` (`update.go`) and can be turned off in Settings, About. The plan's description of what the check sends has no verification step against `update.go`.
* **Rationale & Recommendation:** Mention both on the privacy page and add a verification step.

#### implementation-readiness-1-22 - Skill rules B7, B9 and B10 are not planned - Severity: Nit
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-codebase-details`)
* **Affected Scope:** lines 334, 337, 345
* **Discrepancy Description:** The footer has a privacy link but no terms link (skill B10, and Alternative H covers only the proof sections). `Nav` has no current-section indicator (a one-page scroll-spy would be a fourth script), and no hover, active or focus states are specified for buttons and links. The `TaglineReveal` text style and max width are not stated. The mobile menu omits the 24 px rise (Spacing-300) from skill B7.
* **Rationale & Recommendation:** Record each deviation or specify it.

#### implementation-readiness-1-23 - JSON-LD fields and wording - Severity: Nit
* **Reviewer Lens:** `egm-implementation-readiness` (also `egm-style`)
* **Affected Scope:** lines 313, 323-324, 144
* **Discrepancy Description:** `SoftwareApplication` needs `applicationCategory`, `operatingSystem` and an `offers` price of 0, none specified. Line 323 says the page adds a `FAQPage` block while line 313 says `site.ts` exports `faqJsonLd`, so item 8 should say it uses that export to keep the "cannot disagree" guarantee. "Free of charge" is not release data, so "present in the data" should read "present on the page".
* **Rationale & Recommendation:** Specify the fields and align the wording.

#### implementation-readiness-1-24 - Contradictions with the earlier sections - Severity: Nit
* **Reviewer Lens:** `egm-implementation-readiness`
* **Affected Scope:** line 398 (conflicts with lines 47, 60, 85, outside the audited range)
* **Discrepancy Description:** Line 47 says the app change is "one added step in release.yml" but line 398 adds a job. Lines 60 and 85 describe the superseded Cloudflare deploy hook, while the plan now uses `repository_dispatch` and `SITE_DISPATCH_TOKEN`.
* **Rationale & Recommendation:** Update the earlier sections to match.

#### codebase-details-1-4 - README link location is vague - Severity: Nit
* **Reviewer Lens:** `egm-codebase-details`
* **Affected Scope:** line 403
* **Discrepancy Description:** "Near the top" of the README gives no exact location or text for the link.
* **Rationale & Recommendation:** State the location and text.

#### style-1-2 - Package names are vague - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** lines 288, 349-351 (also line 260)
* **Discrepancy Description:** Phrases like "the package that exposes raw SVG files" and "a self-hosted Geist font package" are vague. Name the package or say "not fixed".
* **Rationale & Recommendation:** Precise naming (see also implementation-readiness-1-5).

#### style-1-3 - `global.css` obligations are one dense paragraph - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** line 298
* **Discrepancy Description:** Seven obligations sit in one paragraph.
* **Rationale & Recommendation:** Split into a list (values covered by implementation-readiness-1-2).

#### style-1-4 - Nav wording contradicts "flat dark backgrounds" and the no-script mechanism is unnamed - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** line 334 (conflicts with line 152 and goal line 36)
* **Discrepancy Description:** "Floating compact bar with a translucent blurred surface" is not flat. "Anchor-based fallback" does not name the mechanism.
* **Rationale & Recommendation:** Confirm the skill allows the blurred nav or change the wording, and name the mechanism (for example a `:target` rule or `<details>`).

#### style-1-5 - Filler phrasing and a fragment - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** lines 398, 403
* **Discrepancy Description:** "The job fails loudly when the call fails" has no measurable meaning, and "Not before." is a fragment.
* **Rationale & Recommendation:** Write "the job exits non-zero" and "after the site is live".

#### style-1-6 - Manual steps are ambiguous - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** lines 413-415, 418, 56
* **Discrepancy Description:** Step 7 says "another Windows PC" while line 56 says the author's own PC showed no warning. Step 3 names no secret names (line 177 uses `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`).
* **Rationale & Recommendation:** Say "a Windows PC that has not run the app" and name the secrets.

#### style-1-7 - Verification pass criterion is missing - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** lines 424, 427 (also line 242)
* **Discrepancy Description:** "The author reads performance, accessibility and best-practices results" has no pass criterion, and line 242 says there is no numeric budget, so the check cannot fail.
* **Rationale & Recommendation:** State that the author records the scores, or give a threshold.

#### style-1-8 - The licence default is stated twice - Severity: Nit
* **Reviewer Lens:** `egm-style`
* **Affected Scope:** lines 283, 391
* **Discrepancy Description:** "MIT licensed like the app unless the author decides otherwise" repeats.
* **Rationale & Recommendation:** State the default once.
