import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { BRAND } from "@/data/brandConfig";
import { services } from "@/data/services";
import Arrow from "./Arrow";
import BrandLogo from "./BrandLogo";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export default function Header({
  ctaLabel = "Book a call",
  theme = "dark",
  contactHref = "#contact",
}: {
  ctaLabel?: string;
  theme?: "dark" | "light";
  contactHref?: string;
}) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const threshold = 12;
    const topZone = 24;
    let referenceY = Math.max(0, window.scrollY);
    let hidden = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const nextHidden = y <= topZone
        ? false
        : hidden ? referenceY - y < threshold : y - referenceY >= threshold;

      if (nextHidden !== hidden) {
        hidden = nextHidden;
        referenceY = y;
        setHiddenOnScroll(hidden);
      } else if (y <= topZone) {
        referenceY = y;
      } else {
        // Track the furthest point in the current direction to ignore small reversals.
        referenceY = hidden ? Math.max(referenceY, y) : Math.min(referenceY, y);
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const el = menuRef.current;
    if (el) {
      el.inert = !open;
    }

    if (!open) return;

    document.documentElement.classList.add("menu-open");
    document.body.classList.add("menu-open");

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    const mobileViewport = window.matchMedia("(max-width: 960px)");
    const preventBackgroundTouchScroll = (event: TouchEvent) => {
      if (!mobileViewport.matches || !event.cancelable || !el) return;
      const insideDrawer = event.target instanceof Node && el.contains(event.target);
      if (!insideDrawer || el.scrollHeight <= el.clientHeight) event.preventDefault();
    };
    document.addEventListener("touchmove", preventBackgroundTouchScroll, { passive: false });

    return () => {
      document.documentElement.classList.remove("menu-open");
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("touchmove", preventBackgroundTouchScroll);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const followLogo = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    closeMenu();
    if (window.location.pathname !== "/" || window.location.hash) return;

    event.preventDefault();
    event.stopPropagation();
    // Let the drawer release its scroll lock before moving the page.
    window.requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "auto" }));
  };
  const followMobileLink = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    const { href, hash } = event.currentTarget;
    if (href !== window.location.href || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    // Revisit the destination even when the address did not change.
    event.preventDefault();
    window.requestAnimationFrame(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
  };
  const activeService = services[activeIndex] ?? services[0];
  const useLightNav = theme === "light" && !open;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className={`nav ${useLightNav ? "nav--light" : ""} ${open ? "nav--menu-open" : ""} ${hiddenOnScroll && !open ? "nav--hidden" : ""}`}>
        <a className="logo" href="/" onClick={followLogo} aria-label="MOMENTO GROWTH home">
          <BrandLogo variant="nav" onLight={useLightNav} />
        </a>
        {!useLightNav && !open && (
          <nav className="navlinks" aria-label="Main navigation">
            <a href="/#services">Services</a>
            <a href="/#process">Framework</a>
            <a href="/branding">Brand &amp; work</a>
            <a href={contactHref}>Contact</a>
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
          {!open && (
            <a className={`book ${useLightNav ? "book--dark" : ""}`} href={contactHref}>
              <span>{ctaLabel}</span>
              <Arrow />
            </a>
          )}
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
        <nav className="mobile-menu-links" aria-label="Mobile navigation">
          <a href="/#services" onClick={followMobileLink}>Services</a>
          <a href="/#process" onClick={followMobileLink}>Framework</a>
          <a href="/branding" onClick={followMobileLink}>Brand &amp; Work</a>
          <a href={contactHref} onClick={followMobileLink}>Contact</a>
        </nav>
        <div className="menu-shell">
          <div className="menu-col-services">
            <p className="eyebrow">Our services</p>
            <div className="menu-services">
              {services.map((s, i) => (
                <div
                  key={s.path}
                  className={`menu-service-item ${i === activeIndex ? "is-active" : ""}`}
                  style={{ "--menu-i": i } as CSSProperties}
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                >
                  <span className="menu-copy">
                    <strong className="menu-title">{s.name}</strong>
                    <small>{s.menuSubtitle}</small>
                  </span>
                  <span className="menu-num">0{i + 1}</span>
                </div>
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
              <a href="/branding" onClick={closeMenu}>
                Brand &amp; Showcase
              </a>
              <a href={contactHref} onClick={closeMenu}>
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
            <div className="menu-preview-card">
              <img src={activeService.card} alt={activeService.name} loading="lazy" decoding="async" />
              <div className="menu-preview-shade" />
              <div className="menu-preview-body" key={activeService.path}>
                <span className="eyebrow">{activeService.previewKicker}</span>
                <strong>0{activeIndex + 1}</strong>
                <p>{activeService.previewText}</p>
              </div>
            </div>
            <a className="button button--light menu-preview-cta" href={contactHref} onClick={closeMenu}>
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
              <span>WhatsApp {BRAND.whatsappDisplay}</span>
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
