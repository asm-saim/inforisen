import { useEffect, useRef, useState } from "react";
import apiIcon from "../assets/features/api.png";
import massIcon from "../assets/features/mass-order.png";
import dripIcon from "../assets/features/drip-feed.png";

const FEATURES = [
  { icon: apiIcon, title: "API Integration", text: "Our SMM panel API runs on REST with JSON response, free for all accounts, no separate signup needed. Resellers and developers can place orders, check live order status, pull the full service list, manage refills, cancel orders, and check account balance, all programmatically. Connect once and automate everything from a single integration." },
  { icon: massIcon, title: "Mass Order", text: "Stop placing orders one by one. With mass ordering, you submit everything in a single go, multiple links, multiple platforms, and no volume limit. Every mass order runs at wholesale pricing, so the bigger your campaign. The more you order, the more you save." },
  { icon: dripIcon, title: "Drip Feed System", text: "Our panel automatically detects order size and delivers gradually, with no manual setup needed. Larger orders trigger drip feed by default, spreading delivery over time so growth looks natural and avoids sudden spikes that could flag your account. Available across most services on the panel." },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);

export default function Features({ id = "features" }) {
  const ref = useRef(null);
  const track = useRef(null);
  const [seen, setSeen] = useState(false);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const t = track.current;
    const measure = () => {
      setPages(Math.max(1, Math.round(t.scrollWidth / t.clientWidth)));
      setPage(Math.round(t.scrollLeft / t.clientWidth));
    };
    measure();
    t.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => { t.removeEventListener("scroll", measure); window.removeEventListener("resize", measure); };
  }, []);

  const go = (dir) => {
    const t = track.current;
    const next = Math.min(Math.max(page + dir, 0), pages - 1);
    t.scrollTo({ left: next * t.clientWidth, behavior: "smooth" });
  };

  return (
    <section id={id} ref={ref} className={`feat ${seen ? "is-in" : ""}`}>
      <span className="feat__glow feat__glow--l" aria-hidden="true" />
      <span className="feat__glow feat__glow--r" aria-hidden="true" />
      <div className="container">
        <header className="feat__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={10} /></div>
          <span className="badge badge--mono">Key Features</span>
          <h2 className="feat__title">Key Features of <em>Our SMM Panel</em></h2>
          <p className="feat__text">From API integration to drip-feed control, every feature in our SMM panel is built to give resellers, creators, and agencies full control over how their orders run.</p>
        </header>

        <div className="feat__track" ref={track}>
          {FEATURES.map((f, i) => (
            <article key={f.title} className="feat__card" style={{ "--i": i }}>
              <span className="feat__icon"><img src={f.icon} alt="" width="44" height="44" /></span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>

        <div className="feat__nav reveal" style={{ "--d": ".3s" }}>
          <button onClick={() => go(-1)} disabled={page === 0} aria-label="Previous">‹</button>
          <div className="feat__dots" aria-hidden="true">
            {Array.from({ length: pages }).map((_, i) => <i key={i} className={i === page ? "on" : ""} />)}
          </div>
          <button onClick={() => go(1)} disabled={page >= pages - 1} aria-label="Next">›</button>
        </div>
      </div>
    </section>
  );
}
