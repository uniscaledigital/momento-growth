import { useEffect, useRef, useState } from "react";
import type { BrandReel } from "@/data/brands";
import { activateExclusiveVideo, clearExclusiveVideo } from "@/lib/videoPlayback";

export default function ReelCard({ reel, label }: { reel: BrandReel; label: string }) {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const retryTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(retryTimer.current), []);

  const handleError = () => {
    if (attempt > 0) {
      setStatus("failed");
      return;
    }
    if (retryTimer.current !== undefined) return;

    setStatus("loading");
    retryTimer.current = window.setTimeout(() => {
      retryTimer.current = undefined;
      setAttempt(1);
    }, 600);
  };

  if (!reel.video || status === "failed") {
    return (
      <div className="ig-reel-card ig-reel-card--pending">
        <b>Reel unavailable here</b>
        <a href={reel.instagramReelUrl} target="_blank" rel="noopener noreferrer">
          Watch Reel on Instagram
        </a>
      </div>
    );
  }

  const ready = () => setStatus("ready");

  return (
    <div className="ig-reel-card ig-reel-card--player">
      <video
        key={attempt}
        className="ig-reel-video"
        poster={reel.thumbnail}
        controls
        playsInline
        muted
        preload="metadata"
        aria-label={label}
        onPlay={(event) => activateExclusiveVideo(event.currentTarget)}
        onPause={(event) => {
          clearExclusiveVideo(event.currentTarget);
          if (event.currentTarget.readyState >= 1) ready();
        }}
        onEnded={(event) => clearExclusiveVideo(event.currentTarget)}
        onLoadedMetadata={ready}
        onCanPlay={ready}
        onPlaying={ready}
        onWaiting={(event) => {
          if (!event.currentTarget.paused) setStatus("loading");
        }}
        onError={(event) => {
          if (event.target === event.currentTarget) handleError();
        }}
      >
        <source src={attempt ? `${reel.video}?retry=1` : reel.video} type="video/mp4" onError={handleError} />
      </video>
      {status === "loading" && (
        <span className="ig-reel-loading" role="status">
          Loading Reel…
        </span>
      )}
    </div>
  );
}
