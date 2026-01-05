export const PlayerState = {
  IDLE: "IDLE",
  LOADING: "LOADING",
  READY: "READY",
  PLAYING: "PLAYING",
  PAUSED: "PAUSED",
  SEEKING: "SEEKING",
  BUFFERING: "BUFFERING",
  ENDED: "ENDED",
} as const;

export type PlayerState = (typeof PlayerState)[keyof typeof PlayerState];
