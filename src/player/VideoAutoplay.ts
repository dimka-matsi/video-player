import type { AutoplayPolicy } from "../types/interfaces";

export class VideoAutoplay implements AutoplayPolicy {
  play(video: HTMLVideoElement) {
    video
      .play()
      .then(() => {
        console.log("Autoplay started!");
      })
      .catch(() => {
        console.log("Autoplay was prevented.");
      });
  }
}
