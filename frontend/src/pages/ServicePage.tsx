import type { CSSProperties } from "react";
import type { Service } from "@/data/services";
import Arrow from "@/components/Arrow";
import Button from "@/components/Button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";

const PROCESS_STEPS = [
  ["Audit", "Your market, competitors and current numbers."],
  ["Plan", "One focused plan, channel by channel."],
  ["Make", "Everything made by our in-house team."],
  ["Optimise", "More budget and energy on what wins."],
] as const;

export default function ServicePage({ service }: { service: Service }) {
  return (
    <>
      <Header ctaLabel="Book a strategy call" />
      <main id="main-content">
        <section className="inner-hero">
          <img src={service.hero} alt="" decoding="async" />
          <div className="inner-overlay" />
          <div className="inner-copy reveal">
            <span className="eyebrow">{service.kicker}</span>
            <h1>{service.title}</h1>
            <p>{service.lead}</p>
            <Button>Book a strategy call</Button>
          </div>
        </section>
        <section className="statement">
          <span className="eyebrow dark-eye">The outcome</span>
          <h2>{service.result}</h2>
        </section>
        <section className="capabilities">
          <div className="section-head">
            <div>
              <span className="eyebrow dark-eye">What we do</span>
              <h2>{service.section}</h2>
            </div>
            <Button>Get pricing &amp; catalogue</Button>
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
        <section className="process">
          <span className="eyebrow">How we work</span>
          <h2>
            Clear before clever.
            <br />
            Measured every week.
          </h2>
          <div>
            {PROCESS_STEPS.map(([step, description], i) => (
              <article key={step}>
                <b>0{i + 1}</b>
                <h3>{step}</h3>
                <p>{description}</p>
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
