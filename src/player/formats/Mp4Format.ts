import type { PlaybackProvider } from "../../types/interfaces";

export class Mp4Format implements PlaybackProvider {
  load(video: HTMLVideoElement, url: string): void {
    video.src = url;
    video.load();
  }
}
