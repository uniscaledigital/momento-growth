import type { CSSProperties } from "react";
import { OPERATIONAL_FRAMEWORK } from "@/data/brandConfig";
import type { Service } from "@/data/services";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

export default function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <Header ctaLabel="Book a consultation" />
      <main id="main-content">
        <section className="inner-hero">
          <img src={service.hero} alt="" decoding="async" />
          <div className="inner-overlay" />
          <div className="inner-copy reveal">
            <span className="eyebrow">{service.kicker}</span>
            <h1>{service.title}</h1>
            <p>{service.lead}</p>
            <Button>Request diagnostic audit</Button>
          </div>
        </section>
        <section className="statement">
          <span className="eyebrow dark-eye">The outcome</span>
          <h2>{service.result}</h2>
        </section>
        <section className="capabilities">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">Capabilities</span>
              <h2>{service.section}</h2>
            </div>
            <Button>Get custom scope</Button>
          </div>
          <div className="cap-grid">
            {service.items.map(([title, text], i) => (
              <article
                className="scroll-reveal"
                style={{ "--delay": `${i * 80}ms` } as CSSProperties}
                key={title}
              >
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Arrow />
              </article>
            ))}
          </div>
        </section>
        <section className="process process--ivory">
          <span className="eyebrow dark-eye">Four-stage operational framework</span>
          <h2>
            Consultative diagnosis.
            <br />
            Custom ROI pricing.
          </h2>
          <div>
            {OPERATIONAL_FRAMEWORK.map((item) => (
              <article key={item.stage}>
                <b>{item.stage}</b>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
