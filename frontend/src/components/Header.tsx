import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/brandConfig";
import { services } from "@/data/services";
import Arrow from "./Arrow";
import BrandLogo from "./BrandLogo";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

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
        <a className="logo" href="/" aria-label="MOMENTO GROWTH home">
          <BrandLogo variant="nav" onLight={useLightNav} />
        </a>
        {!useLightNav && (
          <nav className="navlinks" aria-label="Main navigation">
            <a href="/#services">Services</a>
            <a href="/#process">Framework</a>
            <a href="/branding">Brand &amp; work</a>
            <a href="#contact">Contact</a>
          </nav>
        )}
        <div className="nav-actions">
          {useLightNav && (
            <a
              className="nav-phone-btn"
              href={BRAND.phoneHref}
              aria-label={`Call Momento Growth at ${BRAND.phoneDisplay}`}
            >
              <PhoneIcon size={16} />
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
        <div className="menu-brand-bar">
          <a href="/" onClick={closeMenu} aria-label="MOMENTO GROWTH home">
            <BrandLogo variant="drawer" />
          </a>
          <span className="menu-brand-region">{BRAND.regionsShort}</span>
        </div>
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
              <a href="/#process" onClick={closeMenu}>
                4-Step Framework
              </a>
              <a href="/#industries" onClick={closeMenu}>
                Industries
              </a>
              <a href="/branding" onClick={closeMenu}>
                Brand &amp; Showcase
              </a>
              <a href="#contact" onClick={closeMenu}>
                Contact
              </a>
            </div>
            <div className="menu-offices">
              <div>
                <b>Operational base</b>
                <span>{BRAND.regions}</span>
              </div>
              <div>
                <b>Positioning</b>
                <span>{BRAND.tagline}</span>
              </div>
              <div className="menu-direct">
                <b>Direct channels</b>
                <a href={BRAND.phoneHref}>Call: {BRAND.phoneDisplay}</a>
                <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp: {BRAND.whatsappDisplay}
                </a>
                <a href={BRAND.instagramUrl} target="_blank" rel="noreferrer">
                  Instagram: @{BRAND.instagramHandle}
                </a>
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
              Book a diagnostic call
              <Arrow />
            </a>
            <a
              className="menu-whatsapp-link"
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              <WhatsAppIcon size={16} />
              <span style={{ marginLeft: 8 }}>WhatsApp {BRAND.whatsappDisplay}</span>
            </a>
            <div className="menu-social-row">
              <a href={BRAND.phoneHref} aria-label={`Call ${BRAND.phoneDisplay}`}>
                <PhoneIcon size={14} />
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`WhatsApp ${BRAND.whatsappDisplay}`}
              >
                <WhatsAppIcon size={14} />
              </a>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @momento_growth"
              >
                <InstagramIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
