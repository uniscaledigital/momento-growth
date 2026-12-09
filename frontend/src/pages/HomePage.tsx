import { useEffect, useState, type CSSProperties } from "react";
import { services } from "@/data/services";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const SEARCH_QUERIES = [
  "best dentist near me",
  "school admission",
  "skin clinic vijayawada",
  "digital marketing agency",
] as const;

const MARQUEE_CLIENTS = [
  "Haute Cuisine",
  "Goldiam",
  "Raaga Signature",
  "Influence",
  "TONI&GUY",
  "BOSCH",
  "Srinivasa",
  "BEDSINDIA",
  "Srikanth Spine",
  "Dr. Rao’s",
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
              <div className="search-pill" aria-label="Live search example">
                <span>⌕</span>
                <strong>{typedQuery}</strong>
                <i aria-hidden="true" />
              </div>
              <h1>
                Your customers
                <br />
                are <em>searching.</em>
              </h1>
            </div>
            <div className="hero-right reveal delay">
              <h2>
                Be what
                <br />
                they find.
              </h2>
              <p>
                SEO, ads, websites, branding and video. From the first search to a full order book.
              </p>
              <div>
                <Button>Book a call</Button>
                <a className="text-link" href="/branding">
                  View our work <Arrow />
                </a>
              </div>
            </div>
          </div>

          <div className="client-marquee" aria-label="Selected client brands">
            <div className="client-marquee-track">
              {[...MARQUEE_CLIENTS, ...MARQUEE_CLIENTS].map((client, idx) => (
                <span key={`${client}-${idx}`}>{client}</span>
              ))}
            </div>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">Our services</span>
              <h2>
                Being found is half the sale. <span>We handle both halves.</span>
              </h2>
            </div>
            <Button>Book a call</Button>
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

        <section className="proof">
          <div className="proof-title">
            <span className="eyebrow">What numbers say</span>
            <h2>
              Marketers lie.
              <br />
              <em>Numbers don’t.</em>
            </h2>
          </div>
          <div className="stats scroll-reveal">
            <div>
              <strong>100+</strong>
              <span>clients grown</span>
            </div>
            <div>
              <strong>167</strong>
              <span>industries understood</span>
            </div>
            <div>
              <strong>$13.5M+</strong>
              <span>generated</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
