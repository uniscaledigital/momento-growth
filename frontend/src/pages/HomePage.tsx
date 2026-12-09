import { useEffect, useState, type CSSProperties } from "react";
import {
  BRAND,
  DIFFERENTIATORS,
  EXCLUSIVITY_POLICY,
  OPERATIONAL_FRAMEWORK,
  TARGET_INDUSTRIES,
} from "@/data/brandConfig";
import { services } from "@/data/services";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const SEARCH_QUERIES = [
  "slow social media growth",
  "creative agency warangal",
  "local seo hanamkonda kazipet",
  "commercial video production",
] as const;

const MARQUEE_ITEMS = [
  BRAND.name,
  "Tri-Cities • Telangana",
  ...BRAND.fivePillars,
  "Category Exclusivity",
  "Diagnostic Strategy",
  "Commercial Cinematography",
] as const;

function useTypewriterQuery(): string {
  const [queryIndex, setQueryIndex] = useState(0);
  const [charCount, setCharCount] = useState(4);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setCharCount(SEARCH_QUERIES[0].length);
      return;
    }

    const current = SEARCH_QUERIES[queryIndex];
    let delay = deleting ? 36 : 72;

    if (!deleting && charCount === current.length) {
      delay = 1400;
    } else if (deleting && charCount === 0) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (charCount < current.length) {
          setCharCount((c) => c + 1);
        } else {
          setDeleting(true);
        }
      } else if (charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setQueryIndex((idx) => (idx + 1) % SEARCH_QUERIES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [queryIndex, charCount, deleting]);

  return SEARCH_QUERIES[queryIndex].slice(0, charCount);
}

export default function HomePage() {
  const typedQuery = useTypewriterQuery();

  return (
    <>
      <Header />
      <main id="main-content">
        <section className="home-hero">
          <div className="planet" />
          <div className="shooting-star" aria-hidden="true" />
          <div className="hero-grid">
            <div className="hero-left reveal">
              <div className="search-pill" aria-label="Live creative search example">
                <span>⌕</span>
                <strong>{typedQuery}</strong>
                <i aria-hidden="true" />
              </div>
              <h1>
                Tired of slow
                <br />
                social <em>growth?</em>
              </h1>
            </div>
            <div className="hero-right reveal delay">
              <h2>
                Creative
                <br />
                marketing.
              </h2>
              <p>
                {BRAND.tagline} {BRAND.positioning}
              </p>
              <div>
                <Button>Book a consultation</Button>
                <a className="text-link" href="/branding">
                  Explore brand &amp; work <Arrow />
                </a>
              </div>
            </div>
          </div>

          <div className="client-marquee" aria-label="Momento Growth positioning and pillars">
            <div className="client-marquee-track">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`}>{item}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">Six core services</span>
              <h2>
                Your brand needs creative marketing.{" "}
                <span>Built for authority and revenue growth.</span>
              </h2>
            </div>
            <Button>Request diagnosis</Button>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <a
                className="service-card scroll-reveal"
                style={{ "--delay": `${i * 70}ms` } as CSSProperties}
                href={`/${s.path}`}
                key={s.path}
              >
                <img src={s.card} alt="" loading="lazy" decoding="async" />
                <div className="card-shade" />
                <div className="card-copy">
                  <span>
                    0{i + 1} / {s.name}
                  </span>
                  <h3>{s.cardTitle}</h3>
                  <p>{s.cardText}</p>
                  <Arrow />
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="proof" id="about">
          <div className="proof-title">
            <span className="eyebrow">Why Momento Growth</span>
            <h2>
              Compete on
              <br />
              <em>memory.</em>
            </h2>
            <p className="proof-copy">{BRAND.description}</p>
            <span className="proof-region-tag">{BRAND.regions}</span>
          </div>
          <div className="stats scroll-reveal">
            {DIFFERENTIATORS.map((diff) => (
              <div key={diff.number}>
                <strong>{diff.number}</strong>
                <div className="diff-copy">
                  <b>{diff.title}</b>
                  <span>{diff.description}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="process" id="process">
          <span className="eyebrow dark-eye">Operational framework</span>
          <h2>
            Consultative diagnosis.
            <br />
            Zero generic packages.
          </h2>
          <div>
            {OPERATIONAL_FRAMEWORK.map((item, i) => (
              <article
                className="scroll-reveal"
                style={{ "--delay": `${i * 80}ms` } as CSSProperties}
                key={item.stage}
              >
                <b>{item.stage}</b>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="industries-section" id="industries">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">Target industries</span>
              <h2>
                Six priority sectors across the Tri-Cities.{" "}
                <span>Dedicated focus per vertical.</span>
              </h2>
            </div>
            <Button>Check sector availability</Button>
          </div>
          <div className="cap-grid">
            {TARGET_INDUSTRIES.map((industry, i) => (
              <article
                className="scroll-reveal"
                style={{ "--delay": `${i * 70}ms` } as CSSProperties}
                key={industry.number}
              >
                <span>SECTOR {industry.number}</span>
                <h3>{industry.title}</h3>
                <p>{industry.description}</p>
              </article>
            ))}
          </div>

          <div className="exclusivity-banner scroll-reveal">
            <div>
              <span className="eyebrow">{EXCLUSIVITY_POLICY.kicker}</span>
              <h3>{EXCLUSIVITY_POLICY.headline}</h3>
              <p>{EXCLUSIVITY_POLICY.description}</p>
            </div>
            <a className="button button--light" href={BRAND.whatsappUrl} target="_blank" rel="noreferrer">
              Consult on WhatsApp
              <Arrow />
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
