import { useEffect, useState } from "react";

const LINKS = ["Home", "Service", "API", "About Us", "Contact Us", "Blog"];

const LockIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="1.5" y="6.5" width="11" height="8" rx="2" />
    <path d="M4 6.5V4.5a3 3 0 016 0v2" />
  </svg>
);

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <div className="container nav__bar">
        <a href="#home" className="nav__logo">Inforisen</a>

        <nav className="nav__links" aria-label="Main">
          {LINKS.map((l) => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`}>{l}</a>
          ))}
        </nav>

        <div className="nav__actions">
          <a href="#sign-up" className="nav__signup">
            <LockIcon /> Sign Up
          </a>
          <button
            className="toggle"
            onClick={onToggleTheme}
            role="switch"
            aria-checked={theme === "dark"}
            aria-label="Toggle dark mode"
          >
            <span className="toggle__knob" />
          </button>
          <button
            className="nav__burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div className={`nav__drawer ${open ? "is-open" : ""}`}>
        {LINKS.map((l) => (
          <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`} onClick={() => setOpen(false)}>{l}</a>
        ))}
        <a href="#sign-up" onClick={() => setOpen(false)}>Sign Up</a>
      </div>
    </header>
  );
}
