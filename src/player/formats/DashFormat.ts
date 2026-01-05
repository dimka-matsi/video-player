import type { PlaybackProvider } from "../../types/interfaces";

export class DashFormat implements PlaybackProvider {
  private dash?: dashjs.MediaPlayerClass;

  load(video: HTMLVideoElement, url: string): void {
    this.dash = dashjs.MediaPlayer().create();
    this.dash.initialize(video, url, false);
  }

  destroy(): void {
    this.dash?.reset();
    this.dash = undefined;
  }
}
