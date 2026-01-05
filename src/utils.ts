import { VideoFormats, type VideoFormat } from "./constants/videoFormats";

export function getExtension(url: string): VideoFormat | undefined {
  try {
    const { pathname } = new URL(url);
    const idx = pathname.lastIndexOf(".");
    if (idx === -1) return undefined;
    const ext = pathname.substring(idx + 1).toLowerCase();

    // проверяем, входит ли расширение в список допустимых
    if (Object.values(VideoFormats).includes(ext as VideoFormat)) {
      return ext as VideoFormat;
    }
    return undefined;
  } catch {
    return undefined;
  }
}
