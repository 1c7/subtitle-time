class SubtitleTime {
  constructor(time, format) {
    // Initialize the 4 time components
    this.hour = 0;
    this.minute = 0;
    this.second = 0;
    this.millisecond = 0;

    this.format = format;
    this.original_time = time;

    this.INPUT_FORMAT_IS_NOT_SUPPORTED = "不支持此输入格式";
    this.OUPUT_FORMAT_IS_NOT_SUPPORTED = "不支持此输出格式";

    const allowed_format = ["ass", "srt", "vtt", "ms", "millisecond", "s", "second"];
    if (!allowed_format.includes(format)) {
      throw this.INPUT_FORMAT_IS_NOT_SUPPORTED;
    }

    if (format === "ms" || format === "millisecond") {
      const int_ms = parseInt(time, 10);
      this._set_time_using_millisecond(int_ms);
    }

    if (format === "second" || format === "s") {
      const millisecond_array = String(time).split(".");
      if (millisecond_array.length === 2) {
        const frac = millisecond_array[1].slice(0, 3).padEnd(3, "0");
        this.millisecond = parseInt(frac, 10);
        this._set_time_using_second(millisecond_array[0]);
      } else {
        this._set_time_using_second(time);
      }
    }

    if (format === "ass") {
      const millisecond_array = time.split(".");
      const centis = (millisecond_array[1] || "0").slice(0, 2).padEnd(2, "0");
      this.millisecond = parseInt(centis, 10) * 10;

      const time_array = millisecond_array[0].split(":");
      this.hour = parseInt(time_array[0], 10);
      this.minute = parseInt(time_array[1], 10);
      this.second = parseInt(time_array[2], 10);
    }

    if (format === "srt") {
      const millisecond_array = time.split(",");
      const ms = (millisecond_array[1] || "0").slice(0, 3).padEnd(3, "0");
      this.millisecond = parseInt(ms, 10);

      const time_array = millisecond_array[0].split(":");
      this.hour = parseInt(time_array[0], 10);
      this.minute = parseInt(time_array[1], 10);
      this.second = parseInt(time_array[2], 10);
    }

    if (format === "vtt") {
      // Supports both MM:SS.mmm (e.g. 00:04.000) and HH:MM:SS.mmm (e.g. 00:01:18.114)
      const array = time.split(".");
      if (array.length === 2) {
        const ms = array[1].slice(0, 3).padEnd(3, "0");
        this.millisecond = parseInt(ms, 10);
      }
      const h_m_s = array[0].split(":");
      if (h_m_s.length === 3) {
        this.hour = parseInt(h_m_s[0], 10);
        this.minute = parseInt(h_m_s[1], 10);
        this.second = parseInt(h_m_s[2], 10);
      } else {
        this.hour = 0;
        this.minute = parseInt(h_m_s[0], 10);
        this.second = parseInt(h_m_s[1], 10);
      }
    }

    this._set_null_to_zero();
  }

  _key_property() {
    return {
      hour: this.hour,
      minute: this.minute,
      second: this.second,
      millisecond: this.millisecond,
    };
  }

  _set_time_using_millisecond(time) {
    this.millisecond = time % 1000;
    const second = (time - (time % 1000)) / 1000;
    this._set_time_using_second(second);
    this._set_null_to_zero();
  }

  _set_time_using_second(time) {
    let second = parseFloat(time);
    if (second >= 3600) {
      this.hour = Math.floor(second / 3600);
      second = second - this.hour * 3600;
    }
    if (second >= 60) {
      this.minute = Math.floor(second / 60);
      second = second - this.minute * 60;
    }
    this.second = second;
    this._set_null_to_zero();
  }

  _set_null_to_zero() {
    if (this.hour == null) this.hour = 0;
    if (this.minute == null) this.minute = 0;
    if (this.second == null) this.second = 0;
    if (this.millisecond == null) this.millisecond = 0;
  }

  _second() {
    const result =
      this.hour * 3600 + this.minute * 60 + this.second + this.millisecond / 1000;
    return Math.round(result * 1000) / 1000;
  }

  /**
   * Convert this time to the given format:
   * 'second' | 's' | 'millisecond' | 'ms' | 'srt' | 'vtt' | 'ass'
   */
  to(time_unit) {
    const allowed_time_unit = ["ass", "srt", "vtt", "ms", "millisecond", "s", "second"];
    if (!allowed_time_unit.includes(time_unit)) {
      throw this.OUPUT_FORMAT_IS_NOT_SUPPORTED;
    }
    this._set_null_to_zero();

    if (time_unit === "second" || time_unit === "s") {
      return this._second();
    }
    if (time_unit === "millisecond" || time_unit === "ms") {
      return Math.round(this._second() * 1000);
    }

    const minute = String(this.minute).padStart(2, "0");
    const second = String(this.second).padStart(2, "0");

    if (time_unit === "ass") {
      const centiseconds = String(Math.floor(this.millisecond / 10)).padStart(2, "0");
      return `${this.hour}:${minute}:${second}.${centiseconds}`;
    }

    const hour = String(this.hour).padStart(2, "0");
    const millisecond = String(this.millisecond).padStart(3, "0");

    if (time_unit === "srt") {
      return `${hour}:${minute}:${second},${millisecond}`;
    }
    if (time_unit === "vtt") {
      return `${hour}:${minute}:${second}.${millisecond}`;
    }
  }

  /** Difference in seconds (this - other). */
  diffInSecond(subtitle_time) {
    return Math.round((this._second() - subtitle_time.to("second")) * 1000) / 1000;
  }

  /** Whether both SubtitleTime instances represent the exact same time. */
  isEqual(subtitle_time) {
    return (
      this.hour === subtitle_time.hour &&
      this.minute === subtitle_time.minute &&
      this.second === subtitle_time.second &&
      this.millisecond === subtitle_time.millisecond
    );
  }

  /** Whether this time is strictly earlier than the given time. */
  isEarlier(subtitle_time) {
    return this._second() < subtitle_time.to("second");
  }

  /** Whether this time is strictly later than the given time. */
  isLater(subtitle_time) {
    return this._second() > subtitle_time.to("second");
  }
}

exports.SubtitleTime = SubtitleTime;
