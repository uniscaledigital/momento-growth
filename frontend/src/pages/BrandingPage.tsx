import { useEffect, useRef, useState, type CSSProperties } from "react";
import { brands } from "@/data/brands";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const DELIVERABLES = [
  {
    num: "01",
    title: "Logo & identity",
    text: "The mark, colours and type, ready for every size.",
    badge: "Cards, Letterheads, ID cards",
  },
  {
    num: "02",
    title: "Menus & packaging",
    text: "Menus, bags, boxes, cups and labels.",
    badge: "Print-ready dielines",
  },
  {
    num: "03",
    title: "Signage & spaces",
    text: "Shop boards, reception walls and wayfinding.",
    badge: "Outdoor & interior specs",
  },
  {
    num: "04",
    title: "Social & guidelines",
    text: "Post templates and one guide your team can follow.",
    badge: "Figma & Canva kits",
  },
] as const;

const FAQS = [
  {
    q: "What does a branding project include?",
    a: "Strategy, logo, colours, typography, voice and guidelines, plus the pieces your business actually uses: menus, packaging, signboards, stationery, uniforms and social templates. Book a call and we’ll send the catalogue.",
  },
  {
    q: "Can you build a brand before we open?",
    a: "Yes — most of our hospitality and clinic launches start 6–10 weeks before opening day so signage, menus, packaging and digital presence are ready before your first customer walks in.",
  },
  {
    q: "Can you refresh my existing logo?",
    a: "Yes. We can modernize an established mark while preserving brand recognition, then extend it into a cohesive colour, type and print system.",
  },
  {
    q: "Will you apply the brand to my website and social media?",
    a: "Yes. Because our web, video and performance teams work under one roof, your new identity carries straight into your site, Reels templates and ad creatives.",
  },
  {
    q: "How much does branding cost?",
    a: "Packages depend on deliverables (identity-only vs full launch with packaging and signage). Book a quick strategy call and we’ll share clear scope options.",
  },
] as const;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export default function BrandingPage() {
  const doorStageRef = useRef<HTMLDivElement>(null);
  const ribbonStageRef = useRef<HTMLDivElement>(null);
  const [doorProgress, setDoorProgress] = useState(0);
  const [ribbonProgress, setRibbonProgress] = useState(0.15);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDoorProgress(1);
      setRibbonProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const doorEl = doorStageRef.current;
      if (doorEl) {
        const rect = doorEl.getBoundingClientRect();
        const scrollable = Math.max(1, doorEl.offsetHeight - window.innerHeight);
        setDoorProgress(clamp01(-rect.top / scrollable));
      }

      const ribbonEl = ribbonStageRef.current;
      if (ribbonEl) {
        const rect = ribbonEl.getBoundingClientRect();
        const total = window.innerHeight + rect.height;
        const passed = window.innerHeight - rect.top;
        setRibbonProgress(clamp01(passed / Math.max(1, total)));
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
    if (!el) return;
    const targetY = el.offsetTop + Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  const doorsOpen = doorProgress > 0.35;
  const dashLength = 1400;
  const dashOffset = Math.round(dashLength * (1 - ribbonProgress));

  return (
    <>
      <Header ctaLabel="Book a strategy call" />
      <main id="main-content" className="branding-page">
        <section className="door-stage" ref={doorStageRef}>
          <div className="door-sticky">
            <div
              className="door-reveal"
              style={{
                opacity: 0.25 + doorProgress * 0.75,
                transform: `scale(${0.94 + doorProgress * 0.06})`,
              }}
            >
              <div className="door-float-card door-float-card--tl">
                <img src="/assets/brand/shot-kairo-s.webp" alt="Kairo branding" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--tr">
                <img src="/assets/brand/shot-gottipati-s.webp" alt="Gottipati branding" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--bl">
                <img src="/assets/brand/shot-kashmir-drizzle-s.webp" alt="Kashmir Drizzle branding" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--br">
                <img src="/assets/brand/shot-raaga-s.webp" alt="Raaga branding" decoding="async" />
              </div>

              <div className="door-reveal-center">
                <h2>
                  Doors open.
                  <br />
                  Brand ready.
                </h2>
                <p>
                  14 restaurants, cafés and clinics we branded before their first customer walked
                  in.
                </p>
                <div className="door-reveal-actions">
                  <Button href="#work">See the brands</Button>
                  <a className="button button--light" href="#contact">
                    Start yours
                    <Arrow />
                  </a>
                </div>
              </div>
            </div>

            <div
              className="door-panel door-panel--left"
              style={{ transform: `translate3d(${-doorProgress * 102}%, 0, 0)` }}
              aria-hidden={doorProgress > 0.92}
            >
              <span className="door-pill door-pill--top">Logos &amp; identity</span>
              <h1>We build the brand</h1>
              <span className="door-pill door-pill--bottom">Ready on day one</span>
              <span className="door-handle" aria-hidden="true" />
            </div>

            <div
              className="door-panel door-panel--right"
              style={{ transform: `translate3d(${doorProgress * 102}%, 0, 0)` }}
              aria-hidden={doorProgress > 0.92}
            >
              <span className="door-handle" aria-hidden="true" />
              <h2>
                before the
                <br />
                <em>doors open</em>
              </h2>
              <span className="door-subtitle">Restaurants, cafés, clinics</span>
            </div>

            <button
              type="button"
              className={`door-sign ${doorsOpen ? "is-open" : ""}`}
              onClick={openDoorsSmoothly}
              aria-label="Scroll to open doors"
            >
              <span className="door-sign-dot" aria-hidden="true" />
              <span>{doorsOpen ? "NOW OPEN" : "OPENING SOON"}</span>
            </button>

            <button
              type="button"
              className="door-scroll-hint"
              style={{ opacity: Math.max(0, 1 - doorProgress * 2.5) }}
              onClick={openDoorsSmoothly}
            >
              <span>Branding agency in Vijayawada &amp; Visakhapatnam</span>
              <small>SCROLL TO OPEN ↓</small>
            </button>
          </div>
        </section>

        <section className="portfolio" id="work">
          <div className="portfolio-intro">
            <span className="door-pill">Brand &amp; Visual</span>
            <h2>
              From the sign outside to the menu in their hands. One brand, ready on day one.
            </h2>
            <span className="door-pill">Print-ready files</span>
          </div>

          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">Portfolio</span>
              <h2>Selected brands</h2>
            </div>
          </div>

          <div className="brand-grid brand-grid--3">
            {brands.map((brand, i) => (
              <a
                className="scroll-reveal"
                style={{ "--delay": `${(i % 3) * 80}ms` } as CSSProperties}
                href={`/branding-${brand.slug}`}
                key={brand.slug}
              >
                <img
                  src={`/assets/brand/shot-${brand.slug}-s.webp`}
                  alt={`${brand.name} brand identity`}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <h3>{brand.name}</h3>
                  <span>{brand.category}</span>
                  <Arrow />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="deliverables-ribbon" id="deliverables" ref={ribbonStageRef}>
          <div className="deliverables-head">
            <span className="eyebrow">Deliverables</span>
            <h2>Everything with your name on it.</h2>
          </div>

          <div className="ribbon-stage">
            <svg
              className="ribbon-svg"
              viewBox="0 0 800 960"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M120 40 C 560 120, 620 260, 260 360 C 40 420, 120 580, 560 660 C 740 700, 620 860, 240 920"
                stroke="rgba(184, 224, 78, 0.16)"
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M120 40 C 560 120, 620 260, 260 360 C 40 420, 120 580, 560 660 C 740 700, 620 860, 240 920"
                stroke="#b8e04e"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={dashLength}
                strokeDashoffset={dashOffset}
              />
            </svg>

            <div className="ribbon-items">
              {DELIVERABLES.map((item, idx) => (
                <article
                  key={item.num}
                  className={`ribbon-item ${idx % 2 === 1 ? "ribbon-item--right" : ""}`}
                >
                  <span className="ribbon-badge">{item.badge}</span>
                  <div>
                    <b>{item.num}</b>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="faq-head">
            <span className="eyebrow dark-eye">FAQ</span>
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
      <WhatsAppFab />
    </>
  );
}
