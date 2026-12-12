import { useEffect, useState } from "react";
import type { Brand } from "@/data/brands";
import {
  activateExclusiveVideo,
  clearExclusiveVideo,
  pauseAllVideos,
} from "@/lib/videoPlayback";
import Header from "@/components/Header";
import ShowcaseLogo from "@/components/ShowcaseLogo";
import { ArrowLeftIcon, InstagramIcon } from "@/components/Icons";

export default function BrandCasePage({ brand }: { brand: Brand }) {
  const [failedReels, setFailedReels] = useState<Record<string, boolean>>({});

  useEffect(() => {
    return () => {
      pauseAllVideos();
    };
  }, [brand.slug]);

  return (
    <>
      <Header contactHref="/#contact" />
      <main id="main-content" className="ig-brand-page">
        <div className="ig-shell">
          <div className="ig-topbar">
            <a className="ig-back-link" href="/branding#work">
              <ArrowLeftIcon size={15} />
              <span>All Showcases</span>
            </a>
          </div>

          <header className="ig-profile" aria-label={`${brand.name} brand showcase`}>
            <div className="ig-avatar-ring">
              <div className="ig-avatar showcase-logo">
                <ShowcaseLogo key={brand.slug} src={brand.logo ?? brand.thumb} name={brand.name} />
              </div>
            </div>

            <div className="ig-profile-info">
              <div className="ig-profile-title-row">
                <h1>{brand.name}</h1>
                <span className="ig-handle">@{brand.instagramUsername}</span>
              </div>
              <div className="ig-stats-row">
                <span>
                  <b>{brand.reels.length}</b> {brand.reels.length === 1 ? "Reel" : "Reels"}
                </span>
              </div>
              <div className="ig-profile-actions">
                <a
                  className="ig-instagram-btn"
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <InstagramIcon size={16} />
                  <span>View More Reels on Instagram</span>
                </a>
              </div>
            </div>
          </header>

          <section className="ig-reels-section" aria-label={`${brand.name} Reels gallery`}>
            <div className="ig-reels-grid">
              {brand.reels.map((reel, idx) =>
                reel.video && !failedReels[reel.id] ? (
                  <div className="ig-reel-card" key={reel.id}>
                    <video
                      className="ig-reel-video"
                      src={reel.thumbnail ? reel.video : `${reel.video}#t=0.001`}
                      poster={reel.thumbnail}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${brand.name} Reel ${idx + 1}`}
                      onPlay={(event) => activateExclusiveVideo(event.currentTarget)}
                      onPause={(event) => clearExclusiveVideo(event.currentTarget)}
                      onEnded={(event) => clearExclusiveVideo(event.currentTarget)}
                      onError={() => setFailedReels((previous) => ({ ...previous, [reel.id]: true }))}
                    />
                  </div>
                ) : (
                  <div className="ig-reel-card ig-reel-card--pending" key={reel.id}>
                    <b>Reel unavailable here</b>
                    <a href={reel.instagramReelUrl} target="_blank" rel="noopener noreferrer">
                      Watch Reel on Instagram
                    </a>
                  </div>
                ),
              )}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
