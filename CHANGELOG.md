# Changelog

All notable changes to `subtitle-time` are documented in this file.

## 1.1.0 - 2026-12-23

### Fixed
- Fixed short VTT timestamp parsing (`MM:SS.mmm`, e.g. `00:04.005`) returning `NaN` for seconds.
- Fixed millisecond zero-padding direction in `to('srt')`, `to('vtt')`, and `to('ass')` (`padStart` instead of `padEnd`, e.g. `5ms` now formats as `005` instead of `500`, and `50ms` in ASS formats as `.05` instead of `.50`).
- Fixed fractional seconds parsing so values like `1.05` and `1.005` preserve leading zeros.
- Fixed `isLater()` returning `true` when two timestamps are equal.
- Fixed floating-point rounding drift in `_second()`, `to('ms')`, and `diffInSecond()`.

### Added
- Added TypeScript declaration file (`index.d.ts`).
- Replaced dead English README link with an English `README.md` and kept Chinese docs in `README-zh.md`.
- Added GitHub Actions CI workflow running tests on Node 18, 20, and 22.

### Changed
- Switched tests from outdated `ava@3` to Node's built-in `node:test` runner (zero dev dependencies, zero audit vulnerabilities) and replaced silent `if (ok) t.pass()` checks with strict assertions.
- Added `"files": ["index.js", "index.d.ts"]` to keep the published npm package minimal.
