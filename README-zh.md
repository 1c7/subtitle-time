# subtitle-time

[English README](./README.md)

轻量、零依赖的字幕时间解析与转换库，支持 **SRT**、**VTT**、**ASS**、**秒**、**毫秒** 之间互相转换，内置 TypeScript 类型声明。

## 安装

```bash
npm install subtitle-time
```

## 使用示例

```js
const { SubtitleTime } = require("subtitle-time");

// 秒 -> SRT / VTT / ASS
new SubtitleTime(61, "second").to("srt"); // '00:01:01,000'
new SubtitleTime(61, "second").to("vtt"); // '00:01:01.000'
new SubtitleTime(61, "second").to("ass"); // '0:01:01.00'

// ASS -> 秒 / 毫秒
new SubtitleTime("0:01:15.50", "ass").to("second"); // 75.5
new SubtitleTime("0:01:15.50", "ass").to("ms"); // 75500

// SRT -> VTT
new SubtitleTime("00:01:01,000", "srt").to("vtt"); // '00:01:01.000'

// 短格式 VTT（MM:SS.mmm）-> SRT
new SubtitleTime("00:04.005", "vtt").to("srt"); // '00:00:04,005'
```

支持的格式字符串：`'srt'`、`'vtt'`、`'ass'`、`'second'` / `'s'`、`'millisecond'` / `'ms'`。

## 测试

```bash
npm test
```

## 更新日志

见 [CHANGELOG.md](./CHANGELOG.md)。

## License

MIT
