# Changelog

All notable changes.

## Unreleased

## 0.11.0 — 2026-12-16

### Changed

- Less memory: terminal output is sent in chunks the page acknowledges, so a flood such as
  `cat bigfile` no longer piles up; the files list builds only the rows on screen.
- Settings, Terminal: _Use the graphics card_.

### Added

- Highlighting: errors, warnings and dates get colours.

## 0.10.0 — 2026-12-11

### Added

- Snippet variables: `{{host}}`, `{{user}}`, `{{port}}` and `{{name}}`.

## 0.9.0 — 2026-12-11

### Fixed

- Release builds: Windows test of the self-update.

## 0.6.0, 0.5.0

Tagged, but their release builds failed; nothing was published. Use 0.6.1.

## 0.4.0 — 2026-12-11

### Added

- Older entry.
