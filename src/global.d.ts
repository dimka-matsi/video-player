declare class Hls {
  constructor(config?: any);
  static isSupported(): boolean;
  loadSource(source: string): void;
  attachMedia(video: HTMLVideoElement): void;
  destroy(): void;
}

declare namespace dashjs {
  class MediaPlayerClass {
    initialize(video: HTMLVideoElement, url: string, autoplay: boolean): void;
    reset(): void;
  }
  function MediaPlayer(): {
    create: () => MediaPlayerClass;
  };
}
