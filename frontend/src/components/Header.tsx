import { useEffect, useRef, useState } from "react";
import { services } from "@/data/services";
import Arrow from "./Arrow";

export default function Header() {
  const [open, setOpen] = useState(false);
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
            Book a call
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
        <p className="eyebrow">Our services</p>
        <div className="menu-services">
          {services.map((s, i) => (
            <a href={`/${s.path}`} key={s.path} onClick={closeMenu}>
              <span>0{i + 1}</span>
              {s.name}
              <Arrow />
            </a>
          ))}
        </div>
        <div className="menu-bottom">
          <a href="/" onClick={closeMenu}>
            Home
          </a>
          <a href="/branding" onClick={closeMenu}>
            Our work
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </div>
      </div>
    </>
  );
}
