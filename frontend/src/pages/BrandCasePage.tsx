import { useEffect } from "react";
import type { Brand } from "@/data/brands";
import { pauseAllVideos } from "@/lib/videoPlayback";
import Header from "@/components/Header";
import ReelCard from "@/components/ReelCard";
import ShowcaseLogo from "@/components/ShowcaseLogo";
import { ArrowLeftIcon, InstagramIcon } from "@/components/Icons";

export default function BrandCasePage({ brand }: { brand: Brand }) {
  useEffect(() => {
    const pauseWhenHidden = () => {
      if (document.hidden) pauseAllVideos();
    };

    document.addEventListener("visibilitychange", pauseWhenHidden);
    window.addEventListener("pagehide", pauseAllVideos);
    return () => {
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      window.removeEventListener("pagehide", pauseAllVideos);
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
              {brand.reels.map((reel, idx) => (
                <ReelCard key={reel.id} reel={reel} label={`${brand.name} Reel ${idx + 1}`} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
