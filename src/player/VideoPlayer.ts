import { PlayerState } from "../constants/playerState";
import type {
  AutoplayPolicy,
  PlaybackProvider,
  PlayerEvents,
} from "../types/interfaces";
import { getExtension } from "../utils";
import { MediaProviderFactory } from "./formats/MediaProviderFactory";
import { VideoEvents } from "./VideoEvents";

export class VideoPlayer implements PlayerEvents {
  private video: HTMLVideoElement;
  private autoplay: AutoplayPolicy;

  // current state player
  private state: PlayerState = PlayerState.IDLE;

  // current playback provider: MP4, HLS, DASH
  private playbackProvider?: PlaybackProvider;

  // event handler HTMLVideoElement
  private eventHandler: VideoEvents;

  constructor(video: HTMLVideoElement, autoplay: AutoplayPolicy) {
    this.video = video;
    this.autoplay = autoplay;

    // init VideoEvents
    this.eventHandler = new VideoEvents(video, this);

    // logging output
    this.eventHandler.print();
  }

  load(url: string): void {
    // destroy previus provider
    this.playbackProvider?.destroy?.();

    // changed state to LOADING
    this.setState(PlayerState.LOADING);

    // define extension file
    const ext = getExtension(url);
    if (!ext) {
      console.warn("Unknown video format:", url);
      return;
    }

    // create playback provider: MP4, HLS, DASH
    this.playbackProvider = MediaProviderFactory.create(ext);

    // load video
    this.playbackProvider.load(this.video, url);

    // accept autoplay
    this.autoplay.play(this.video);
  }

  // state handler
  onStateChange(state: PlayerState) {
    this.setState(state);
  }

  // buffering handler
  onBuffering(durationMs: number) {
    console.log(`Buffering took ${durationMs.toFixed(0)}ms`);
  }

  // set state player
  private setState(state: PlayerState) {
    if (this.state !== state) {
      this.state = state;
      console.log("STATE:", state);
    }
  }
}
