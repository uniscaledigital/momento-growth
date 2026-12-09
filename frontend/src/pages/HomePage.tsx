import type { CSSProperties } from "react";
import { services } from "@/data/services";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReactionPicker from "@/components/ReactionPicker";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="home-hero">
          <div className="planet" />
          <div className="hero-grid">
            <div className="hero-left reveal">
              <div className="search-pill">
                <span>⌕</span> dentist near me
                <i />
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
          <div className="hero-line">
            <span>Trusted by ambitious brands</span>
            <span>Strategy • Design • Growth</span>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">What we do</span>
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
      <ReactionPicker />
    </>
  );
}
