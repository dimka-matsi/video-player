export const VideoFormats = {
  MP4: "mp4",
  HLS: "m3u8",
  DASH: "mpd",
} as const;

export type VideoFormat = (typeof VideoFormats)[keyof typeof VideoFormats];
