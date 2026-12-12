import { useEffect, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import { BRAND } from "@/data/brandConfig";
import { brands } from "@/data/brands";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import ShowcaseLogo from "@/components/ShowcaseLogo";
import Footer from "@/components/Footer";
import { ArrowDownIcon } from "@/components/Icons";

const FAQS = [
  {
    q: "How does MOMENTO GROWTH work differently from traditional agencies?",
    a: "We follow a consultative and diagnostic approach rather than offering generic social media posting packages. Every engagement starts by analyzing your footprint, diagnosing bottlenecks, building an exclusive creative roadmap and setting custom pricing aligned with target ROI.",
  },
  {
    q: "What does Client Per Sector — Category Exclusivity mean?",
    a: "Within the Tri-Cities (Warangal, Hanamkonda and Kazipet), Momento Growth aims to partner with only one business per industry sector so our creative team gives dedicated strategic focus without managing competing brands.",
  },
  {
    q: "What creative deliverables are included in a brand partnership?",
    a: "Every roadmap combines commercial-grade cinematography, scripted Reels and social narratives, cohesive visual identity assets, performance advertising and local search visibility tailored to your business goals.",
  },
  {
    q: "Which services can be combined after the diagnostic audit?",
    a: "Depending on your diagnostic findings, your roadmap can combine Cinematography & Video Production, Content Strategy & Copywriting, Social Media Management, Performance Ads, Local SEO & Search Visibility, Brand Development & Digital Assets, and Website Development.",
  },
  {
    q: "How do we check category availability and book a consultation?",
    a: "Reach us directly on WhatsApp or call +91 75691 02251, message @momento_growth on Instagram, or submit your number in the consultation form below.",
  },
] as const;

const CLIENT_SHOWCASE_LOGOS = [
  { pos: "tl", name: "Netha Vastra", src: "/assets/brand/netha-vastra.png" },
  { pos: "tr", name: "Sunshine Dental Clinic", src: "/assets/brand/sunshine-dental-clinic.png" },
  { pos: "bl", name: "Srasthu Swagruha Foods", src: "/assets/brand/srasthu-swagruha-foods.png" },
  { pos: "br", name: "Kakatiya Tyres", src: "/assets/brand/kakatiya-tyres.png" },
] as const;

function fallbackToJpg(event: SyntheticEvent<HTMLImageElement>) {
  const img = event.currentTarget;
  if (!img.dataset.fb) {
    img.dataset.fb = "1";
    img.src = img.src.replace(/(?:-clean)?\.png$/i, ".jpg");
  }
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export default function BrandingPage() {
  const doorStageRef = useRef<HTMLDivElement>(null);
  const doorStickyRef = useRef<HTMLDivElement>(null);
  const [doorProgress, setDoorProgress] = useState(0);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDoorProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doorEl = doorStageRef.current;
      const stickyEl = doorStickyRef.current;
      if (doorEl && stickyEl) {
        const rect = doorEl.getBoundingClientRect();
        const scrollable = Math.max(1, doorEl.offsetHeight - stickyEl.offsetHeight);
        setDoorProgress(clamp01(-rect.top / scrollable));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const openDoorsSmoothly = () => {
    const el = doorStageRef.current;
    const stickyEl = doorStickyRef.current;
    if (!el || !stickyEl) return;
    const targetY = window.scrollY + el.getBoundingClientRect().top + Math.max(0, el.offsetHeight - stickyEl.offsetHeight);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: targetY, behavior: reduced ? "instant" : "smooth" });
  };

  const doorsOpen = doorProgress > 0.35;

  return (
    <>
      <Header ctaLabel="Book a consultation" theme={doorProgress > 0.7 ? "light" : "dark"} />
      <main id="main-content" className="branding-page">
        <section className="door-stage" ref={doorStageRef}>
          <div className="door-sticky" ref={doorStickyRef}>
            <div
              className="door-reveal"
              style={{
                opacity: 0.25 + doorProgress * 0.75,
                transform: `scale(${0.94 + doorProgress * 0.06})`,
              }}
            >
              {CLIENT_SHOWCASE_LOGOS.map((logo) => (
                <figure className={`door-float-card door-float-card--${logo.pos}`} key={logo.name}>
                  <div className="door-float-media showcase-logo">
                    <img
                      src={logo.src}
                      alt={`${logo.name} logo`}
                      loading="lazy"
                      decoding="async"
                      onError={fallbackToJpg}
                    />
                  </div>
                  <figcaption>{logo.name}</figcaption>
                </figure>
              ))}

              <div className="door-reveal-center">
                <h2>
                  Unforgettable
                  <br />
                  by design.
                </h2>
                <p>{BRAND.fivePillarsSummary}</p>
                <div className="door-reveal-actions">
                  <Button href="#work">Explore showcase</Button>
                  <a className="button button--light" href="#contact">
                    Book consultation
                  </a>
                </div>
              </div>
            </div>

            <div
              className="door-panel door-panel--left"
              style={{ transform: `translate3d(${-doorProgress * 102}%, 0, 0)` }}
              aria-hidden={doorProgress > 0.92}
            >
              <span className="door-pill door-pill--top">Category Exclusivity</span>
              <h1>Compete on price,</h1>
              <span className="door-pill door-pill--bottom">Tri-Cities • Telangana</span>
              <span className="door-handle" aria-hidden="true" />
            </div>

            <div
              className="door-panel door-panel--right"
              style={{ transform: `translate3d(${doorProgress * 102}%, 0, 0)` }}
              aria-hidden={doorProgress > 0.92}
            >
              <span className="door-handle" aria-hidden="true" />
              <h2>
                or compete
                <br />
                <em>on memory.</em>
              </h2>
              <span className="door-subtitle">{BRAND.regions}</span>
            </div>

            <button
              type="button"
              className={`door-sign ${doorsOpen ? "is-open" : ""}`}
              onClick={openDoorsSmoothly}
              aria-label="Scroll to open doors"
            >
              <span className="door-sign-dot" aria-hidden="true" />
              <span>{doorsOpen ? "BRAND REVEALED" : "SCROLL TO REVEAL"}</span>
            </button>

            <button
              type="button"
              className="door-scroll-hint"
              style={{ opacity: Math.max(0, 1 - doorProgress * 2.5) }}
              onClick={openDoorsSmoothly}
            >
              <span>
                {BRAND.name} • {BRAND.regionsShort}
              </span>
              <small>
                SCROLL TO OPEN <ArrowDownIcon size={12} />
              </small>
            </button>
          </div>
        </section>

        <section className="portfolio" id="work">
          <div className="portfolio-head">
            <span className="eyebrow">BRANDS WE'VE WORKED WITH</span>
            <h2>Brands we've helped grow, shape and bring to life.</h2>
          </div>

          <div className="brand-grid">
            {brands.map((brand, i) => (
              <a
                className="scroll-reveal"
                style={{ "--delay": `${(i % 3) * 70}ms` } as CSSProperties}
                href={`/branding-${brand.slug}`}
                key={brand.slug}
              >
                <div className="brand-card-image showcase-logo" data-brand={brand.slug}>
                  <ShowcaseLogo src={brand.thumb} name={brand.name} lazy />
                </div>
                <div className="brand-card-info">
                  <div>
                    <h3>{brand.name}</h3>
                    <span>{brand.category}</span>
                  </div>
                  <Arrow />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="faq-head">
            <span className="how-kicker">FAQ</span>
            <h2>Good questions</h2>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
