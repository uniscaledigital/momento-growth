import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import Arrow from "./Arrow";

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
        message: payload.message || "Strategy call request received.",
      });
    } catch {
      setSubmitState({
        status: "error",
        message: "Network error. Please call or email us directly.",
      });
    }
  };

  return (
    <footer id="contact">
      <div className="footer-stars" aria-hidden="true" />
      <div className="footer-cta">
        <span className="eyebrow">Work with us</span>
        <h2>Let’s get you found.</h2>

        <div className="footer-cta-card">
          <h3>Book a free strategy call</h3>
          <p>
            Tell us where you want to grow. We’ll come back with a plan, the channels to use and
            how we’d get you there.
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

        <div className="footer-social-row">
          <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
            IG
          </a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
            FB
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            IN
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube">
            YT
          </a>
        </div>

        <div className="footer-contact-inline">
          <a href="tel:+919391285647">+91 93912 85647</a>
          <span>•</span>
          <a href="mailto:info@succeedodm.com">info@succeedodm.com</a>
          <span>•</span>
          <span>Vijayawada &amp; Visakhapatnam</span>
        </div>
      </div>

      <div className="footer-word" aria-hidden="true">
        Let’s grow
      </div>

      <div className="footer-grid">
        <div>
          <img src="/assets/client/logo-dark.png" alt="Succeedo" loading="lazy" decoding="async" />
          <p>
            Succeedo Digital Marketing. SEO, ads, websites, branding, video and content from
            offices in Vijayawada and Visakhapatnam.
          </p>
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
          <b>Company</b>
          <a href="/branding">Case studies</a>
          <a href="/branding#deliverables">Our process</a>
          <a href="/#services">Who we help</a>
          <a href="/branding#faq">FAQ</a>
        </div>
        <div>
          <b>Contact</b>
          <a href="tel:+919391285647">+91 93912 85647</a>
          <a href="mailto:info@succeedodm.com">info@succeedodm.com</a>
          <span>Rama Rao Street, Kasturibaipet, Vijayawada</span>
          <span>NH16, Maddilapalem, Visakhapatnam</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Succeedo Digital Marketing. Marketing for life.</span>
        <div>
          <a href="#contact">Privacy</a>
          <a href="#contact">Terms</a>
        </div>
      </div>
    </footer>
  );
}
