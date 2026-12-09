import { useState, type FormEvent } from "react";
import { services } from "@/data/services";
import Arrow from "./Arrow";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export default function Footer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const isSubmitting = submitState.status === "submitting";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message }),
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

      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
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
      <div className="footer-cta">
        <span className="eyebrow">Let’s talk</span>
        <h2>Let’s get you found.</h2>
        <p>
          Tell us where you want to grow. We’ll come back with a plan, the channels to use and how
          we’d get you there.
        </p>

        <form className="footer-form" onSubmit={handleSubmit} noValidate>
          <div className="footer-form-row">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              aria-label="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              required
              maxLength={100}
            />
            <input
              type="email"
              name="email"
              placeholder="Work email"
              aria-label="Work email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              required
              maxLength={160}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone / WhatsApp (optional)"
              aria-label="Phone or WhatsApp"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              disabled={isSubmitting}
              maxLength={30}
            />
          </div>
          <textarea
            name="message"
            rows={2}
            placeholder="What do you want to grow? (SEO, ads, website, branding, video)"
            aria-label="Project details"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isSubmitting}
            maxLength={2000}
          />
          <button type="submit" className="button button--light" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Book a free strategy call"}
            <Arrow />
          </button>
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
        </form>
      </div>

      <div className="footer-grid">
        <div>
          <img src="/assets/client/logo-dark.png" alt="Succeedo" loading="lazy" decoding="async" />
          <p>
            SEO, ads, websites, branding, video and content from Vijayawada and Visakhapatnam.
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
          <b>Contact</b>
          <a href="tel:+919391285647">+91 93912 85647</a>
          <a href="mailto:info@succeedodm.com">info@succeedodm.com</a>
          <span>Vijayawada &amp; Visakhapatnam</span>
        </div>
      </div>
      <div className="footer-word">Let’s grow</div>
    </footer>
  );
}
