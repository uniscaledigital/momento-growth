let activeVideo: HTMLVideoElement | null = null;

/**
 * Pause every currently playing video element except `nextVideo` so only
 * one Reel plays with audio at any moment across the entire application.
 */
export function activateExclusiveVideo(nextVideo: HTMLVideoElement): void {
  if (activeVideo && activeVideo !== nextVideo && !activeVideo.paused) {
    activeVideo.pause();
  }

  document.querySelectorAll("video").forEach((el) => {
    if (el !== nextVideo && !el.paused) {
      el.pause();
    }
  });

  activeVideo = nextVideo;
}

/**
 * Clear the active video reference when playback pauses or finishes.
 */
export function clearExclusiveVideo(video: HTMLVideoElement): void {
  if (activeVideo === video) {
    activeVideo = null;
  }
}

/**
 * Pause any active or mounted video elements (e.g. during route changes).
 */
export function pauseAllVideos(): void {
  if (activeVideo && !activeVideo.paused) {
    activeVideo.pause();
  }

  document.querySelectorAll("video").forEach((el) => {
    if (!el.paused) {
      el.pause();
    }
  });

  activeVideo = null;
}
