import { VideoFormats, type VideoFormat } from "../../constants/videoFormats";
import type { PlaybackProvider } from "../../types/interfaces";
import { DashFormat } from "./DashFormat";
import { HlsFormat } from "./HlsFormat";
import { Mp4Format } from "./Mp4Format";

export class MediaProviderFactory {
  static create(format: VideoFormat): PlaybackProvider {
    switch (format) {
      case VideoFormats.MP4:
        return new Mp4Format();
      case VideoFormats.HLS:
        return new HlsFormat();
      case VideoFormats.DASH:
        return new DashFormat();
    }
  }
}
