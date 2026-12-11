import type { SyntheticEvent } from "react";
import type { Brand } from "@/data/brands";
import Header from "@/components/Header";
import { InstagramIcon } from "@/components/Icons";
import WhatsAppFab from "@/components/WhatsAppFab";

function fallbackToJpg(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget;
  if (!img.dataset.fb) {
    img.dataset.fb = "1";
    img.src = img.src.replace(/(?:-clean)?\.png$/i, ".jpg");
  }
}

export default function BrandCasePage({ brand }: { brand: Brand }) {
  const logoSrc = brand.logo ?? brand.thumb;

  return (
    <>
      <Header />
      <main id="main-content" className="ig-brand-page">
        <div className="ig-shell">
          <div className="ig-topbar">
            <a className="ig-back-link" href="/branding#work">
              ← All Showcases
            </a>
          </div>

          <header className="ig-profile" aria-label={`${brand.name} brand showcase`}>
            <div className="ig-avatar-ring">
              <div className="ig-avatar">
                <img
                  src={logoSrc}
                  alt={`${brand.name} logo`}
                  decoding="async"
                  onError={fallbackToJpg}
                />
              </div>
            </div>

            <div className="ig-profile-info">
              <div className="ig-profile-title-row">
                <h1>{brand.name}</h1>
                <a
                  className="ig-handle"
                  href={brand.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{brand.instagramUsername}
                </a>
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
                reel.video ? (
                  <div className="ig-reel-card" key={reel.id}>
                    <video
                      className="ig-reel-video"
                      src={reel.thumbnail ? reel.video : `${reel.video}#t=0.001`}
                      poster={reel.thumbnail}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${brand.name} Reel ${idx + 1}`}
                    />
                  </div>
                ) : (
                  <div className="ig-reel-card ig-reel-card--pending" key={reel.id}>
                    <span className="ig-reel-pending-id">{reel.id}</span>
                    <b>Original MP4 required</b>
                    <code>{reel.expectedMp4Path}</code>
                  </div>
                ),
              )}
            </div>
          </section>
        </div>
      </main>
      <WhatsAppFab />
    </>
  );
}
