import { PlayerState } from "../constants/playerState";
import type { PlayerEvents } from "../types/interfaces";

export class VideoEvents {
  private video: HTMLVideoElement;
  private callbacks: PlayerEvents;
  private bufferingStart: number | null = null;

  constructor(video: HTMLVideoElement, callbacks: PlayerEvents) {
    this.video = video;
    this.callbacks = callbacks;
  }

  print() {
    // state: READY
    this.video.addEventListener("loadeddata", () =>
      this.callbacks.onStateChange(PlayerState.READY)
    );

    // state: PLAYING
    this.video.addEventListener("play", () =>
      this.callbacks.onStateChange(PlayerState.PLAYING)
    );

    //  state: PAUSED
    this.video.addEventListener("pause", () => {
      if (!this.video.ended) this.callbacks.onStateChange(PlayerState.PAUSED);
    });

    //  state: SEEKING
    this.video.addEventListener("seeking", () =>
      this.callbacks.onStateChange(PlayerState.SEEKING)
    );

    // state: BUFFERING (start)
    this.video.addEventListener("waiting", () => {
      this.bufferingStart = performance.now();
      this.callbacks.onStateChange(PlayerState.BUFFERING);
    });

    // state: BUFFERING (end)
    this.video.addEventListener("playing", () => {
      if (this.bufferingStart !== null && this.callbacks.onBuffering) {
        const duration = performance.now() - this.bufferingStart;
        this.callbacks.onBuffering(duration);
        this.bufferingStart = null;
      }
    });

    // state: ENDED
    this.video.addEventListener("ended", () =>
      this.callbacks.onStateChange(PlayerState.ENDED)
    );
  }
}
