# subtitle-time

[中文文档](./README-zh.md)

A lightweight, zero-dependency JavaScript/TypeScript library for parsing and converting subtitle timestamps between **SRT**, **VTT**, **ASS**, **seconds**, and **milliseconds**.

[![npm version](https://img.shields.io/npm/v/subtitle-time.svg)](https://www.npmjs.com/package/subtitle-time)
[![npm downloads](https://img.shields.io/npm/dw/subtitle-time.svg)](https://www.npmjs.com/package/subtitle-time)
[![CI](https://github.com/1c7/subtitle-time/actions/workflows/ci.yml/badge.svg)](https://github.com/1c7/subtitle-time/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/subtitle-time.svg)](https://github.com/1c7/subtitle-time)

## Install

```bash
npm install subtitle-time
```

## Usage

```js
const { SubtitleTime } = require("subtitle-time");

// Seconds -> SRT / VTT / ASS
new SubtitleTime(61, "second").to("srt"); // '00:01:01,000'
new SubtitleTime(61, "second").to("vtt"); // '00:01:01.000'
new SubtitleTime(61, "second").to("ass"); // '0:01:01.00'

// ASS -> seconds / milliseconds
new SubtitleTime("0:01:15.50", "ass").to("second"); // 75.5
new SubtitleTime("0:01:15.50", "ass").to("ms"); // 75500

// SRT -> VTT
new SubtitleTime("00:01:01,000", "srt").to("vtt"); // '00:01:01.000'

// Short VTT (MM:SS.mmm) -> SRT
new SubtitleTime("00:04.005", "vtt").to("srt"); // '00:00:04,005'

// Compare two timestamps
const t1 = new SubtitleTime("0:02:00.99", "ass");
const t2 = new SubtitleTime("0:02:02.99", "ass");
t1.diffInSecond(t2); // -2
t1.isEarlier(t2); // true
t2.isLater(t1); // true
t1.isEqual(t2); // false
```

Supported format strings: `'srt'`, `'vtt'`, `'ass'`, `'second'` / `'s'`, `'millisecond'` / `'ms'`.

TypeScript types (`index.d.ts`) are included.

## Test

```bash
npm test
```

## Changelog

See [CHANGELOG.md](./CHANGELOG.md).

## License

MIT
