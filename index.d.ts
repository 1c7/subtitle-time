export type TimeFormat =
  | "ass"
  | "srt"
  | "vtt"
  | "ms"
  | "millisecond"
  | "s"
  | "second";

export declare class SubtitleTime {
  hour: number;
  minute: number;
  second: number;
  millisecond: number;
  format: TimeFormat;
  original_time: string | number;

  constructor(time: string | number, format: TimeFormat);

  to(time_unit: "second" | "s" | "millisecond" | "ms"): number;
  to(time_unit: "ass" | "srt" | "vtt"): string;
  to(time_unit: TimeFormat): string | number;

  diffInSecond(subtitle_time: SubtitleTime): number;
  isEqual(subtitle_time: SubtitleTime): boolean;
  isEarlier(subtitle_time: SubtitleTime): boolean;
  isLater(subtitle_time: SubtitleTime): boolean;
}
