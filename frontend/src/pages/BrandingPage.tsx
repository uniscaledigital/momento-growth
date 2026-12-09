import { useEffect, useRef, useState, type CSSProperties } from "react";
import { BRAND, EXCLUSIVITY_POLICY } from "@/data/brandConfig";
import { brands } from "@/data/brands";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const HOW_WE_WORK_WORDS =
  "Visual identity, brand voice, customer experience, trust and reputation. Five pillars that turn attention into memory.".split(
    " ",
  );

const DELIVERABLES = [
  {
    lead: "01 Visual",
    tail: "Identity",
    thumb: "/assets/brand/shot-raaga-s.webp",
    text: "Logo architecture, colour systems and typography crafted for instant recall.",
    align: "right",
  },
  {
    lead: "02 Brand",
    tail: "Voice",
    thumb: "/assets/brand/shot-kashmir-drizzle-s.webp",
    text: "Social narratives, short-form scripts and copywriting that sound unmistakably like you.",
    align: "left",
  },
  {
    lead: "03 Customer",
    tail: "Experience",
    thumb: "/assets/brand/shot-gottipati-s.webp",
    text: "Websites, digital assets and touchpoints built to convert visitors into footfall and leads.",
    align: "right",
  },
  {
    lead: "04 Built on",
    tail: "Trust",
    thumb: "/assets/brand/shot-kranti-s.webp",
    text: "Commercial-grade production and single-client-per-sector loyalty across the Tri-Cities.",
    align: "left",
  },
  {
    lead: "05 Lasting",
    tail: "Reputation",
    thumb: "/assets/brand/shot-dr-raos-s.webp",
    text: "Five pillars working together so customers remember you first, not your price.",
    align: "center",
  },
] as const;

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
    q: "What are the five pillars of a strong brand?",
    a: "Building unforgettable brands through Visual Identity, Brand Voice, Customer Experience, Trust and Reputation — united with commercial-grade video production and performance distribution.",
  },
  {
    q: "Which services can be combined after the diagnostic audit?",
    a: "Depending on your diagnostic findings, your roadmap can combine Cinematography & Video Production, Content Strategy & Copywriting, Social Media Management, Performance Ads, Local SEO & Search Visibility, and Brand Development & Digital Assets.",
  },
  {
    q: "How do we check category availability and book a consultation?",
    a: "Reach us directly on WhatsApp or call +91 75691 02251, message @momento_growth on Instagram, or submit your number in the consultation form below.",
  },
] as const;

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

export default function BrandingPage() {
  const doorStageRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<HTMLElement>(null);
  const ribbonStageRef = useRef<HTMLDivElement>(null);
  const [doorProgress, setDoorProgress] = useState(0);
  const [wordProgress, setWordProgress] = useState(0);
  const [ribbonProgress, setRibbonProgress] = useState(0.15);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDoorProgress(1);
      setWordProgress(1);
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

      const wordsEl = wordsRef.current;
      if (wordsEl) {
        const rect = wordsEl.getBoundingClientRect();
        const start = window.innerHeight * 0.85;
        const end = window.innerHeight * 0.25;
        setWordProgress(clamp01((start - rect.top) / Math.max(1, start - end)));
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
  const dashLength = 2100;
  const dashOffset = Math.round(dashLength * (1 - ribbonProgress));

  return (
    <>
      <Header ctaLabel="Book a consultation" theme={doorProgress > 0.7 ? "light" : "dark"} />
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
                <img src="/assets/brand/shot-raaga-s.webp" alt="Hospitality sector showcase" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--tr">
                <img src="/assets/brand/shot-gottipati-s.webp" alt="Healthcare sector showcase" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--bl">
                <img
                  src="/assets/brand/shot-kashmir-drizzle-s.webp"
                  alt="Retail packaging showcase"
                  decoding="async"
                />
              </div>
              <div className="door-float-card door-float-card--br">
                <img src="/assets/brand/shot-kairo-s.webp" alt="Lifestyle brand showcase" decoding="async" />
              </div>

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
              <small>SCROLL TO OPEN ↓</small>
            </button>
          </div>
        </section>

        <section className="how-we-work" ref={wordsRef}>
          <span className="how-kicker">THE FIVE PILLARS</span>
          <div className="how-words-wrap">
            <span className="how-badge how-badge--left">Diagnostic Approach</span>
            <h2 className="how-words" aria-label={HOW_WE_WORK_WORDS.join(" ")}>
              {HOW_WE_WORK_WORDS.map((word, idx) => {
                const threshold = idx / HOW_WE_WORK_WORDS.length;
                const active = wordProgress >= threshold;
                const mid = wordProgress >= threshold - 0.08 && !active;
                return (
                  <span
                    key={`${word}-${idx}`}
                    className={`how-word ${active ? "is-ink" : mid ? "is-olive" : ""}`}
                  >
                    {word}{" "}
                  </span>
                );
              })}
            </h2>
            <span className="how-badge how-badge--right">1 Client Per Sector</span>
          </div>
        </section>

        <section className="portfolio" id="work">
          <div className="portfolio-head">
            <span className="eyebrow">SECTOR SHOWCASE TEMPLATES</span>
            <h2>Built across six priority industries</h2>
          </div>

          <div className="brand-grid brand-grid--3">
            {brands.map((brand, i) => (
              <a
                className="scroll-reveal"
                style={{ "--delay": `${(i % 3) * 70}ms` } as CSSProperties}
                href={`/branding-${brand.slug}`}
                key={brand.slug}
              >
                <img
                  src={brand.thumb}
                  alt={`${brand.name} preview`}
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

            <a className="brand-next-card scroll-reveal" href="#contact">
              <span className="next-kicker">{EXCLUSIVITY_POLICY.kicker}</span>
              <h3>
                Your
                <br />
                <em>sector?</em>
              </h3>
              <p>{EXCLUSIVITY_POLICY.headline} Check availability in Warangal, Hanamkonda &amp; Kazipet.</p>
              <Arrow />
            </a>
          </div>
        </section>

        <section className="deliverables-ribbon" id="deliverables" ref={ribbonStageRef}>
          <div className="deliverables-head">
            <span className="how-kicker">FIVE PILLARS OF A STRONG BRAND</span>
            <h2>Built to stand apart</h2>
          </div>

          <div className="ribbon-stage">
            <svg
              className="ribbon-svg"
              viewBox="0 0 1000 1250"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="momento-gold-ribbon" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A98A4E" />
                  <stop offset="50%" stopColor="#C6A15B" />
                  <stop offset="100%" stopColor="#E5C985" />
                </linearGradient>
              </defs>
              <path
                d="M980 40 C 640 80, 320 260, 260 440 C 200 600, 760 660, 740 840 C 720 1000, 220 980, 260 1120 C 300 1220, 560 1210, 520 1140"
                stroke="url(#momento-gold-ribbon)"
                strokeWidth="15"
                strokeLinecap="round"
                strokeDasharray={dashLength}
                strokeDashoffset={dashOffset}
              />
            </svg>

            <div className="ribbon-items">
              {DELIVERABLES.map((item) => (
                <article key={item.lead} className={`ribbon-item ribbon-item--${item.align}`}>
                  <h3>
                    <em>{item.lead}</em>
                    <span className="ribbon-thumb">
                      <img src={item.thumb} alt="" loading="lazy" decoding="async" />
                    </span>
                    <span>{item.tail}</span>
                  </h3>
                  <p className="ribbon-pill">{item.text}</p>
                </article>
              ))}
            </div>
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
      <WhatsAppFab />
    </>
  );
}
