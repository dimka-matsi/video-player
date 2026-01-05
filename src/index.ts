import { VideoAutoplay } from "./player/VideoAutoplay";
import { VideoPlayer } from "./player/VideoPlayer";

// get the video & select element from the page
const video = document.getElementById("video") as HTMLVideoElement;
const select = document.getElementById("sourceSelect") as HTMLSelectElement;

// create the player and attach it to the video element
const player = new VideoPlayer(video, new VideoAutoplay());

select.addEventListener("change", () => {
  if (select.value) {
    player.load(select.value);
  }
});
