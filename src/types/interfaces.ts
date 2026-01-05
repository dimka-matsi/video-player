import type { PlayerState } from "../constants/playerState";

export interface PlaybackProvider {
  load(video: HTMLVideoElement, url: string): void;
  destroy?(): void;
}

export interface PlayerEvents {
  onStateChange(state: PlayerState): void;
  onBuffering?(durationMs: number): void;
}

export interface AutoplayPolicy {
  play(video: HTMLVideoElement): void;
}
