import { useEffect, useRef, useState } from "react";

const STEPS = [
  { n: "I", title: "Sign Up", text: "Sign up with your email in under 2 minutes. No verification delays, no setup fees.", cta: "Sign Up Now", href: "#sign-up", primary: true },
  { n: "II", title: "Add Funds", text: "Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.", cta: "Check Payment Methods", href: "#payments" },
  { n: "III", title: "Browse Our Services", text: "4,562+ services across 12 platforms — find the right service for your campaign.", cta: "Check Our Service", href: "#service" },
  { n: "IV", title: "Place Your Order", text: "Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.", cta: "Sign Up Now", href: "#sign-up" },
  { n: "V", title: "Get Result", text: "Small orders start within 1 minute. Track live delivery status directly from your dashboard.", cta: "Sign Up Now", href: "#sign-up" },
];

const Lock = () => (
  <svg width="12" height="14" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="1.5" y="6.5" width="11" height="8" rx="2" /><path d="M4 6.5V4.5a3 3 0 016 0v2" /></svg>
);
const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);
const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);

export default function HowItWorks() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={ref} className={`how ${seen ? "is-in" : ""}`}>
      <div className="how__globe" aria-hidden="true">
        <svg viewBox="0 0 800 800">
          <g fill="none" stroke="rgba(255,150,70,.18)" strokeWidth="1.2">
            <ellipse cx="400" cy="400" rx="380" ry="150" transform="rotate(-24 400 400)" />
            <ellipse cx="400" cy="400" rx="330" ry="210" transform="rotate(32 400 400)" />
          </g>
          <circle className="orbit o-a" cx="400" cy="400" r="9" fill="#8a4a1d" />
          <circle className="orbit o-b" cx="400" cy="400" r="6" fill="#6e3a15" />
        </svg>
      </div>

      <div className="container">
        <header className="how__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={6} /></div>
          <span className="badge badge--mono">How does SMM Panel Work?</span>
          <h2 className="how__title">
            Want To Start Placing Orders On Our Panel?
            <em>Follow These Easy Steps.</em>
          </h2>
        </header>

        <div className="how__grid">
          {STEPS.map((s, i) => (
            <article key={s.n + i} className="how__card" style={{ "--i": i }}>
              <span className="how__num">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <a href={s.href} className={`btn btn--sm ${s.primary ? "btn--primary" : "btn--outline"}`}>
                {s.primary && <Lock />}{s.cta}
              </a>
            </article>
          ))}
        </div>

        <div className="how__cta reveal">
          <a href="#sign-up" className="btn btn--primary btn--sm">Get Started <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
