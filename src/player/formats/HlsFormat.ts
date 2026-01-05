import type { PlaybackProvider } from "../../types/interfaces";

export class HlsFormat implements PlaybackProvider {
  private hls?: Hls;

  load(video: HTMLVideoElement, url: string): void {
    if (Hls.isSupported()) {
      this.hls = new Hls();
      this.hls.loadSource(url);
      this.hls.attachMedia(video);
    } else {
      video.src = url;
      video.load();
    }
  }

  destroy(): void {
    this.hls?.destroy();
    this.hls = undefined;
  }
}
