import { useState, type FormEvent } from "react";
import { BRAND } from "@/data/brandConfig";
import { services } from "@/data/services";
import Arrow from "./Arrow";
import BrandLogo from "./BrandLogo";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export default function Footer() {
  const [phone, setPhone] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const isSubmitting = submitState.status === "submitting";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setSubmitState({
          status: "error",
          message: payload.error || "Could not send request. Please try again.",
        });
        return;
      }

      setPhone("");
      setSubmitState({
        status: "success",
        message: payload.message || "Diagnostic consultation request received.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: `Network error. Please WhatsApp or call ${BRAND.phoneDisplay}.`,
      });
    }
  };

  return (
    <footer id="contact">
      <div className="footer-stars" aria-hidden="true" />
      <div className="footer-cta">
        <span className="eyebrow">Tri-Cities • {BRAND.regionsShort}</span>
        <h2>Compete on memory.</h2>

        <div className="footer-cta-card">
          <h3>Request your diagnostic consultation</h3>
          <p>
            {BRAND.heroHook} {BRAND.heroSubHook} {BRAND.consultativeNote}
          </p>

          <form className="footer-pill-form" onSubmit={handleSubmit} noValidate>
            <input
              type="tel"
              name="phone"
              placeholder="Your phone or WhatsApp number"
              aria-label="Your phone or WhatsApp number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={isSubmitting}
              required
              maxLength={30}
            />
            <button type="submit" className="button button--light" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Book a call"}
              <Arrow />
            </button>
          </form>

          {submitState.status === "success" && (
            <p className="footer-status footer-status--ok" role="status">
              {submitState.message}
            </p>
          )}
          {submitState.status === "error" && (
            <p className="footer-status footer-status--err" role="alert">
              {submitState.message}
            </p>
          )}
        </div>

        <div className="footer-social-row" aria-label="Direct contact channels">
          <a
            className="footer-contact-pill"
            href={BRAND.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`WhatsApp Momento Growth at ${BRAND.whatsappDisplay}`}
          >
            <WhatsAppIcon size={17} />
            <span>WhatsApp {BRAND.whatsappDisplay}</span>
          </a>
          <a
            className="footer-contact-pill"
            href={BRAND.phoneHref}
            aria-label={`Call Momento Growth at ${BRAND.phoneDisplay}`}
          >
            <PhoneIcon size={16} />
            <span>Call {BRAND.phoneDisplay}</span>
          </a>
          <a
            className="footer-contact-pill"
            href={BRAND.instagramUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Momento Growth on Instagram @momento_growth"
          >
            <InstagramIcon size={16} />
            <span>@{BRAND.instagramHandle}</span>
          </a>
        </div>

        <div className="footer-contact-inline">
          <span>Operating across {BRAND.regions}</span>
        </div>
      </div>

      <div className="footer-word" aria-hidden="true">
        MOMENTO
      </div>

      <div className="footer-grid">
        <div>
          <BrandLogo variant="footer" />
          <p>{BRAND.description}</p>
        </div>
        <div>
          <b>Services</b>
          {services.map((s) => (
            <a href={`/${s.path}`} key={s.path}>
              {s.name}
            </a>
          ))}
        </div>
        <div>
          <b>Agency</b>
          <a href="/#about">Why Momento Growth</a>
          <a href="/#process">4-Step Framework</a>
          <a href="/#industries">Target Industries</a>
          <a href="/branding">Brand &amp; Showcase</a>
          <a href="/branding#faq">FAQ</a>
        </div>
        <div>
          <b>Tri-Cities Contact</b>
          <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp: {BRAND.whatsappDisplay}
          </a>
          <a href={BRAND.phoneHref}>Phone: {BRAND.phoneDisplay}</a>
          <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">
            Instagram: @{BRAND.instagramHandle}
          </a>
          <span>Warangal • Hanamkonda • Kazipet</span>
          <span>Telangana, India</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>{BRAND.copyright}</span>
        <div>
          <a href="#contact">Category Exclusivity</a>
          <a href="#contact">Consultative Intake</a>
        </div>
      </div>
    </footer>
  );
}
