import { BRAND } from "@/data/brandConfig";
import type { Brand } from "@/data/brands";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function BrandCasePage({ brand }: { brand: Brand }) {
  const heroSrc = brand.hero ?? brand.thumb;
  const gallery = brand.gallery ?? [];

  return (
    <>
      <Header />
      <main id="main-content" className="case-page">
        <section className="case-hero">
          <img src={heroSrc} alt="" decoding="async" />
          <a href="/branding">← All showcases</a>
          <div>
            <span className="eyebrow">{brand.category}</span>
            <h1>{brand.name}</h1>
          </div>
        </section>
        <section className="case-intro">
          <span className="eyebrow dark-eye">Editable showcase template</span>
          <h2>{BRAND.fivePillarsSummary}</h2>
          <p>
            Template showcase slot ready for verified MOMENTO GROWTH client photography, diagnostic
            strategy notes and creative deliverables across {BRAND.regionsShort}.
          </p>
        </section>
        {gallery.length > 0 && (
          <section className="case-images">
            {gallery.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`${brand.name} visual application ${i + 1}`}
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
