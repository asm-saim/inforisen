import { useEffect, useRef, useState } from "react";

const sv = { width: 44, height: 44, viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };

const ICONS = {
  active: (
    <svg {...sv}><circle cx="24" cy="15" r="6" /><circle cx="11" cy="19" r="5" /><circle cx="37" cy="19" r="5" /><path d="M13 38c0-7 5-11 11-11s11 4 11 11M3 36c0-5 3-8 8-8M45 36c0-5-3-8-8-8" /></svg>
  ),
  services: (
    <svg {...sv}><circle cx="24" cy="24" r="19" /><circle cx="24" cy="24" r="10" /><circle cx="24" cy="24" r="3.5" /><path d="M24 5v6M24 37v6M5 24h6M37 24h6" /></svg>
  ),
  users: (
    <svg {...sv}><circle cx="18" cy="16" r="7" /><path d="M5 40c0-8 6-13 13-13s13 5 13 13" /><path d="M30 9.5a7 7 0 010 13M36 28c5 1.5 8 6 8 12" /></svg>
  ),
  orders: (
    <svg {...sv}><rect x="9" y="8" width="30" height="35" rx="4" /><path d="M18 5h12v7H18zM16 22l3 3 5-6M28 22h6M16 33l3 3 5-6M28 33h6" /></svg>
  ),
  completed: (
    <svg {...sv}><path d="M24 5L6 13v18l18 9 18-9V13z" /><path d="M6 13l18 9 18-9M24 22v18" /><circle cx="36" cy="36" r="8" fill="var(--bg)" /><path d="M32 36l3 3 5-6" /></svg>
  ),
  ticket: (
    <svg {...sv}><path d="M5 17l32-8 3 8a4 4 0 000 8l1 4-32 8-1-4a4 4 0 000-8z" transform="translate(0 -2)" /><path d="M16 22h14M16 28h8" /></svg>
  ),
};

const STATS = [
  { icon: "active", label: "Total Active Users", value: 13485 },
  { icon: "services", label: "Total Services", value: 4298 },
  { icon: "users", label: "Total Users", value: 13590 },
  { icon: "orders", label: "Total Orders", value: 1390199 },
  { icon: "completed", label: "Total Completed Orders", value: 1109869 },
  { icon: "ticket", label: "Total Ticket", value: 10561 },
];

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);

const Spark = ({ className, size }) => (
  <svg className={`spark ${className || ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" />
  </svg>
);

function Counter({ to, run }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setV(to);
    let raf;
    const s = performance.now();
    const tick = (t) => {
      const p = Math.min((t - s) / 1800, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);
  return <>{v.toLocaleString("en-IN")}</>;
}

export default function Stats() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section className={`stats ${seen ? "is-in" : ""}`} ref={ref} id="about">
      <span className="stats__glow stats__glow--l" aria-hidden="true" />
      <span className="stats__glow stats__glow--r" aria-hidden="true" />
      <Spark className="s1" size={14} /><Spark className="s2" size={12} />
      <Spark className="s3" size={18} /><Spark className="s4" size={12} />
      <Spark className="s5" size={44} /><Spark className="s6" size={14} />

      <div className="container">
        <div className="stats__head">
          <div className="reveal">
            <span className="badge badge--mono">Global Leader in SMM</span>
            <h2 className="stats__title">#1 Global Growth Platform</h2>
            <p className="stats__sub">Join us today, and let's take your social media expertise to the next level!</p>
          </div>
          <div className="stats__side reveal" style={{ "--d": "0.15s" }}>
            <p>
              We started as a wholesale SMM panel built for resellers. We grew into a platform trusted by creators, agencies, and brands across 20+ countries, with one dashboard, fast delivery, and pricing that actually leaves room for profit.
            </p>
            <a href="#contact-us" className="btn btn--primary btn--sm">Get In Touch <Arrow /></a>
          </div>
        </div>

        <div className="stats__grid">
          {STATS.map((s, i) => (
            <article key={s.label} className="stat" style={{ "--i": i }}>
              <span className="stat__icon">{ICONS[s.icon]}</span>
              <span className="stat__label">{s.label}</span>
              <strong className="stat__value"><Counter to={s.value} run={seen} /></strong>
            </article>
          ))}
        </div>

        <div className="stats__cta reveal">
          <a href="#service" className="btn btn--primary btn--sm">Starting Prices <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
