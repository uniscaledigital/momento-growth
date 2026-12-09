import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import Arrow from "./Arrow";
import BrandLogo from "./BrandLogo";

export default function Header({
  ctaLabel = "Book a call",
  theme = "dark",
}: {
  ctaLabel?: string;
  theme?: "dark" | "light";
}) {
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
  const useLightNav = theme === "light" && !open;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className={`nav ${useLightNav ? "nav--light" : ""}`}>
        <a className="logo" href="/" aria-label="Succeedo home">
          <BrandLogo darkText={useLightNav} />
        </a>
        {!useLightNav && (
          <nav className="navlinks" aria-label="Main navigation">
            <a href="/#services">Services</a>
            <a href="/branding">Our work</a>
            <a href="#contact">Contact</a>
          </nav>
        )}
        <div className="nav-actions">
          {useLightNav && (
            <a className="nav-phone-btn" href="tel:+919391285647" aria-label="Call Succeedo">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          )}
          <a className={`book ${useLightNav ? "book--dark" : ""}`} href="#contact">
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
                  <span className="menu-arrow-slot" aria-hidden="true">
                    <Arrow />
                  </span>
                  <span className="menu-copy">
                    <span className="menu-roll">
                      <span className="menu-roll-track">
                        <strong>{s.name}</strong>
                        <strong className="menu-roll-lime" aria-hidden="true">
                          {s.name}
                        </strong>
                      </span>
                    </span>
                    <small>{s.menuSubtitle}</small>
                  </span>
                  <span className="menu-num">0{i + 1}</span>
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
              <a href="/#services" onClick={closeMenu}>
                Services
              </a>
              <a href="/branding" onClick={closeMenu}>
                Our work
              </a>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </div>
            <div className="menu-offices">
              <div>
                <b>Vijayawada office</b>
                <span>Rama Rao Street, Kasturibaipet</span>
              </div>
              <div>
                <b>Visakhapatnam office</b>
                <span>NH16, Maddilapalem</span>
              </div>
              <div className="menu-direct">
                <b>Talk to us</b>
                <a href="tel:+919391285647">+91 93912 85647</a>
                <a href="mailto:info@succeedodm.com">info@succeedodm.com</a>
              </div>
            </div>
          </div>

          <div className="menu-col-preview">
            <div className="menu-preview-card" key={activeService.path}>
              <img src={activeService.card} alt="" decoding="async" />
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
            <div className="menu-social-row">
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
          </div>
        </div>
      </div>
    </>
  );
}
