import type { Brand } from "@/data/brands";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BrandCasePage({ brand }: { brand: Brand }) {
  const isRaaga = brand.slug === "raaga";

  return (
    <>
      <Header />
      <main id="main-content" className="case-page">
        <section className="case-hero">
          <img
            src={
              isRaaga
                ? "/assets/brand/p/raaga-02-l.webp"
                : `/assets/brand/shot-${brand.slug}-s.webp`
            }
            alt=""
            decoding="async"
          />
          <a href="/branding">← All brands</a>
          <div>
            <span className="eyebrow">{brand.category}</span>
            <h1>{brand.name}</h1>
          </div>
        </section>
        <section className="case-intro">
          <span className="eyebrow dark-eye">About the brand</span>
          <h2>
            A complete identity made to feel confident, distinctive and ready for day one.
          </h2>
          <p>
            Every touchpoint, from typography and colour to signage and packaging, was designed as
            one clear system.
          </p>
        </section>
        {isRaaga && (
          <section className="case-images">
            {["00", "01"].map((n, i) => (
              <img
                key={n}
                src={`/assets/brand/p/raaga-${n}-s.webp`}
                alt={`Raaga identity application ${i + 1}`}
                loading="lazy"
                decoding="async"
              />
            ))}
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
