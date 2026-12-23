const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { SubtitleTime } = require("../index.js");

describe("ASS format", () => {
  it("parses ASS and outputs the same format", () => {
    const t = new SubtitleTime("0:01:15.50", "ass");
    assert.equal(t.to("ass"), "0:01:15.50");
  });

  it("parses ASS with leading zero centiseconds", () => {
    const t = new SubtitleTime("0:00:08.05", "ass");
    assert.equal(t.to("ms"), 8050);
    assert.equal(t.to("ass"), "0:00:08.05");
    assert.equal(t.to("srt"), "00:00:08,050");
  });

  it("parses ASS and outputs seconds", () => {
    const t = new SubtitleTime("0:01:15.50", "ass");
    assert.equal(t.to("second"), 75.5);
  });

  it("parses ASS and outputs milliseconds", () => {
    assert.equal(new SubtitleTime("0:01:15.50", "ass").to("millisecond"), 75500);
    assert.equal(new SubtitleTime("0:02:00.99", "ass").to("millisecond"), 120990);
  });
});

describe("SRT format", () => {
  it("parses SRT and outputs the same format", () => {
    const t = new SubtitleTime("00:01:15,504", "srt");
    assert.equal(t.to("srt"), "00:01:15,504");
  });

  it("preserves leading zeros in milliseconds", () => {
    assert.equal(new SubtitleTime("00:00:05,005", "srt").to("srt"), "00:00:05,005");
    assert.equal(new SubtitleTime("00:00:05,050", "srt").to("vtt"), "00:00:05.050");
    assert.equal(new SubtitleTime("00:00:05,050", "srt").to("ass"), "0:00:05.05");
  });

  it("converts SRT to VTT and ASS", () => {
    const t = new SubtitleTime("00:01:01,000", "srt");
    assert.equal(t.to("vtt"), "00:01:01.000");
    assert.equal(t.to("ass"), "0:01:01.00");
  });
});

describe("VTT format", () => {
  it("parses HH:MM:SS.mmm format", () => {
    const t = new SubtitleTime("00:00:02.300", "vtt");
    assert.equal(t.to("ms"), 2300);
    assert.equal(t.to("vtt"), "00:00:02.300");
  });

  it("parses short MM:SS.mmm format", () => {
    const t = new SubtitleTime("00:04.005", "vtt");
    assert.equal(t.to("ms"), 4005);
    assert.equal(t.to("srt"), "00:00:04,005");
    assert.equal(t.to("vtt"), "00:00:04.005");
  });
});

describe("Seconds and milliseconds", () => {
  it("converts integer and string seconds to SRT", () => {
    assert.equal(new SubtitleTime(30, "second").to("srt"), "00:00:30,000");
    assert.equal(new SubtitleTime("30", "second").to("srt"), "00:00:30,000");
    assert.equal(new SubtitleTime(61, "second").to("srt"), "00:01:01,000");
    assert.equal(new SubtitleTime(3601, "second").to("srt"), "01:00:01,000");
  });

  it("converts fractional seconds accurately", () => {
    assert.equal(new SubtitleTime(125.1, "second").to("srt"), "00:02:05,100");
    assert.equal(new SubtitleTime(125.1, "second").to("vtt"), "00:02:05.100");
    assert.equal(new SubtitleTime(125.12, "second").to("srt"), "00:02:05,120");
    assert.equal(new SubtitleTime(125.107, "second").to("srt"), "00:02:05,107");
    assert.equal(new SubtitleTime(1.05, "second").to("srt"), "00:00:01,050");
    assert.equal(new SubtitleTime(1.005, "second").to("srt"), "00:00:01,005");
    assert.equal(new SubtitleTime(0.423509, "second").to("second"), 0.423);
  });

  it("converts seconds to VTT and ASS", () => {
    assert.equal(new SubtitleTime(61, "second").to("vtt"), "00:01:01.000");
    assert.equal(new SubtitleTime(61, "second").to("ass"), "0:01:01.00");
  });

  it("converts milliseconds to SRT and VTT with leading zeros", () => {
    assert.equal(new SubtitleTime("2200", "ms").to("srt"), "00:00:02,200");
    assert.equal(new SubtitleTime("2300", "ms").to("vtt"), "00:00:02.300");
    assert.equal(new SubtitleTime("3600000", "ms").to("srt"), "01:00:00,000");
    assert.equal(new SubtitleTime("3600200", "ms").to("srt"), "01:00:00,200");
    assert.equal(new SubtitleTime(5, "ms").to("srt"), "00:00:00,005");
    assert.equal(new SubtitleTime(50, "ms").to("vtt"), "00:00:00.050");
    assert.equal(new SubtitleTime(50, "ms").to("ass"), "0:00:00.05");
  });
});

describe("Comparisons and diff", () => {
  it("calculates diffInSecond without floating-point drift", () => {
    const t1 = new SubtitleTime("0:02:00.99", "ass");
    const t2 = new SubtitleTime("0:02:02.99", "ass");
    assert.equal(t1.diffInSecond(t2), -2);
    assert.equal(t2.diffInSecond(t1), 2);
  });

  it("checks isEqual across formats", () => {
    const t1 = new SubtitleTime("2300", "ms");
    const t2 = new SubtitleTime("00:00:02.300", "vtt");
    const t3 = new SubtitleTime("0:02:01.01", "ass");
    assert.equal(t1.isEqual(t2), true);
    assert.equal(t1.isEqual(t3), false);
  });

  it("checks isEarlier and isLater strictly (equal returns false)", () => {
    const t1 = new SubtitleTime("0:02:00.99", "ass");
    const t2 = new SubtitleTime("0:02:01.01", "ass");
    const t3 = new SubtitleTime("0:02:00.99", "ass");
    assert.equal(t1.isEarlier(t2), true);
    assert.equal(t2.isEarlier(t1), false);
    assert.equal(t1.isEarlier(t3), false);
    assert.equal(t2.isLater(t1), true);
    assert.equal(t1.isLater(t2), false);
    assert.equal(t1.isLater(t3), false);
  });
});

describe("Validation", () => {
  it("throws on unsupported input or output format", () => {
    assert.throws(() => new SubtitleTime("00:00:01,000", "xyz"));
    const t = new SubtitleTime("00:00:01,000", "srt");
    assert.throws(() => t.to("xyz"));
  });
});
