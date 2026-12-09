import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import Arrow from "./Arrow";

export default function Header({ ctaLabel = "Book a call" }: { ctaLabel?: string }) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = menuRef.current;
    if (el) {
      el.inert = !open;
    }

    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const activeService = services[activeIndex] ?? services[0];

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="nav">
        <a className="logo" href="/" aria-label="Succeedo home">
          <img src="/assets/client/logo-dark.png" alt="Succeedo" />
        </a>
        <nav className="navlinks" aria-label="Main navigation">
          <a href="/#services">Services</a>
          <a href="/branding">Our work</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="nav-actions">
          <a className="book" href="#contact">
            <span>{ctaLabel}</span>
            <Arrow />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className={`menu-button ${open ? "open" : ""}`}
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-drawer-menu"
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      <div
        id="site-drawer-menu"
        ref={menuRef}
        className={`menu ${open ? "menu--open" : ""}`}
        aria-hidden={!open}
      >
        <div className="menu-shell">
          <div className="menu-col-services">
            <p className="eyebrow">Our services</p>
            <div className="menu-services">
              {services.map((s, i) => (
                <a
                  href={`/${s.path}`}
                  key={s.path}
                  className={i === activeIndex ? "is-active" : ""}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onClick={closeMenu}
                >
                  <span className="menu-num">0{i + 1}</span>
                  <span className="menu-copy">
                    <strong>{s.name}</strong>
                    <small>{s.menuSubtitle}</small>
                  </span>
                  <Arrow />
                </a>
              ))}
            </div>
          </div>

          <div className="menu-col-company">
            <p className="eyebrow">Company</p>
            <div className="menu-company-links">
              <a href="/" onClick={closeMenu}>
                Home
              </a>
              <a href="/branding" onClick={closeMenu}>
                Case studies
              </a>
              <a href="/#services" onClick={closeMenu}>
                Who we help
              </a>
              <a href="/branding#deliverables" onClick={closeMenu}>
                Our process
              </a>
              <a href="/branding#faq" onClick={closeMenu}>
                FAQ
              </a>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </div>
            <div className="menu-offices">
              <div>
                <b>Vijayawada office</b>
                <span>Rama Rao Street, Kasturibaipet, Vijayawada</span>
              </div>
              <div>
                <b>Visakhapatnam office</b>
                <span>NH16, Maddilapalem, Visakhapatnam</span>
              </div>
              <div className="menu-direct">
                <a href="tel:+919391285647">+91 93912 85647</a>
                <a href="mailto:info@succeedodm.com">info@succeedodm.com</a>
              </div>
            </div>
          </div>

          <div className="menu-col-preview">
            <div className="menu-preview-card">
              <img src={activeService.card} alt="" loading="lazy" decoding="async" />
              <div className="menu-preview-shade" />
              <div className="menu-preview-body">
                <span className="eyebrow">{activeService.previewKicker}</span>
                <strong>{activeService.previewStat}</strong>
                <p>{activeService.previewText}</p>
              </div>
            </div>
            <a className="button button--light menu-preview-cta" href="#contact" onClick={closeMenu}>
              Book a free strategy call
              <Arrow />
            </a>
            <a
              className="menu-whatsapp-link"
              href="https://wa.me/919391285647"
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
