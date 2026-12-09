import { useEffect, useRef, useState, type CSSProperties } from "react";
import { brands } from "@/data/brands";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const HOW_WE_WORK_WORDS =
  "From the sign outside to the menu in their hands. One brand, ready on day one.".split(" ");

const DELIVERABLES = [
  {
    lead: "Logo",
    tail: "& identity",
    thumb: "/assets/brand/shot-raaga-s.webp",
    text: "The mark, colours and type, ready for every size.",
    align: "right",
  },
  {
    lead: "Menus",
    tail: "& packaging",
    thumb: "/assets/brand/shot-kashmir-drizzle-s.webp",
    text: "Menus, bags, boxes, cups and labels.",
    align: "left",
  },
  {
    lead: "Signage",
    tail: "& spaces",
    thumb: "/assets/brand/shot-gottipati-s.webp",
    text: "Shop boards, reception walls and wayfinding.",
    align: "right",
  },
  {
    lead: "Stationery",
    tail: "& uniforms",
    thumb: "/assets/brand/shot-kranti-s.webp",
    text: "Cards, letterheads, ID cards, aprons and tees.",
    align: "left",
  },
  {
    lead: "Social",
    tail: "& guidelines",
    thumb: "/assets/brand/shot-dr-raos-s.webp",
    text: "Post templates and one guide your team can follow.",
    align: "center",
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
      <Header ctaLabel="Book a strategy call" theme={doorProgress > 0.7 ? "light" : "dark"} />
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
                <img src="/assets/brand/shot-raaga-s.webp" alt="Raaga branding" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--tr">
                <img src="/assets/brand/shot-gottipati-s.webp" alt="Gottipati branding" decoding="async" />
              </div>
              <div className="door-float-card door-float-card--bl">
                <img
                  src="/assets/brand/shot-kashmir-drizzle-s.webp"
                  alt="Kashmir Drizzle branding"
                  decoding="async"
                />
              </div>
              <div className="door-float-card door-float-card--br">
                <img src="/assets/brand/shot-kairo-s.webp" alt="Kairo branding" decoding="async" />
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

        <section className="how-we-work" ref={wordsRef}>
          <span className="how-kicker">HOW WE WORK</span>
          <div className="how-words-wrap">
            <span className="how-badge how-badge--left">English &amp; తెలుగు</span>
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
            <span className="how-badge how-badge--right">Print-ready files</span>
          </div>
        </section>

        <section className="portfolio" id="work">
          <div className="portfolio-head">
            <span className="how-kicker">PORTFOLIO</span>
            <h2>Selected brands</h2>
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

            <a className="brand-next-card scroll-reveal" href="#contact">
              <span className="next-kicker">NEXT UP</span>
              <h3>
                Your
                <br />
                <em>brand?</em>
              </h3>
              <p>Opening soon, or ready for a fresh look? Let’s build it.</p>
              <Arrow />
            </a>
          </div>
        </section>

        <section className="deliverables-ribbon" id="deliverables" ref={ribbonStageRef}>
          <div className="deliverables-head">
            <span className="how-kicker">WHAT WE MAKE</span>
            <h2>Everything with your name on it</h2>
          </div>

          <div className="ribbon-stage">
            <svg
              className="ribbon-svg"
              viewBox="0 0 1000 1250"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M980 40 C 640 80, 320 260, 260 440 C 200 600, 760 660, 740 840 C 720 1000, 220 980, 260 1120 C 300 1220, 560 1210, 520 1140"
                stroke="#b8e04e"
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
