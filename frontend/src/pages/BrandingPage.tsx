import type { CSSProperties } from "react";
import { brands } from "@/data/brands";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReactionPicker from "@/components/ReactionPicker";

export default function BrandingPage() {
  return (
    <>
      <Header />
      <main id="main-content" className="branding-page">
        <section className="brand-hero">
          <div>
            <span className="eyebrow">Branding agency</span>
            <h1>
              We build the brand
              <br />
              before the doors open.
            </h1>
            <p>
              From the sign outside to the menu in their hands. One brand, ready on day one.
            </p>
            <Button>Start yours</Button>
          </div>
          <img src="/assets/brand/shot-raaga-s.webp" alt="Raaga brand identity" decoding="async" />
        </section>
        <section className="portfolio" id="work">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">Portfolio</span>
              <h2>Selected brands</h2>
            </div>
          </div>
          <div className="brand-grid">
            {brands.map((brand, i) => (
              <a
                className="scroll-reveal"
                style={{ "--delay": `${(i % 2) * 100}ms` } as CSSProperties}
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
      </main>
      <Footer />
      <ReactionPicker />
    </>
  );
}
