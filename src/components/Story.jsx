import { useEffect, useRef, useState } from "react";

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Lock = () => (
  <svg width="13" height="15" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="1.5" y="6.5" width="11" height="8" rx="2" /><path d="M4 6.5V4.5a3 3 0 016 0v2" />
  </svg>
);

/* Bitcoin mark drawn with strokes so it doesn't depend on any font */
const Bitcoin = () => (
  <svg className="story__btc" viewBox="-50 -50 100 100" aria-label="Bitcoin" role="img">
    <g transform="rotate(14)" fill="none" stroke="#fff" strokeWidth="9" strokeLinejoin="miter">
      <path d="M-12 -28V28M-12 -28H6a13 13 0 010 26H-12M-12 -2H10a14 14 0 010 30H-12" />
      <path d="M-3 -40v12M8 -40v12M-3 28v12M8 28v12" strokeWidth="5" />
    </g>
  </svg>
);

const Curl = ({ flip }) => (
  <svg viewBox="0 0 70 50" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" style={flip ? { transform: "scaleX(-1) rotate(180deg)" } : undefined}>
    <path d="M62 14C50 4 30 6 20 18c-8 10 2 24 14 20 10-3 8-18-2-17-8 1-8 11-1 12" />
    <path d="M26 9l-8 3 5 7" />
  </svg>
);

export default function Story() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="about-us" ref={ref} className={`story ${seen ? "is-in" : ""}`}>
      <div className="container story__grid">
        <div className="story__copy reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">SMM Panel Services Provider</span>
          <h2 className="feat__title story__title">The Story Behind <em>Inforisen</em></h2>
          <p>Inforisen started in 2020 after our founder experienced overpriced panels, frequent scams, slow delivery, and poor refunds firsthand. So we built what the market was missing.</p>
          <p>Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+ countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We never ask for your password or bank details. Our Trade License is publicly listed, and every transaction runs through verified payment gateways.</p>
          <p>We exist because resellers, creators, and businesses deserve a panel they can actually trust.</p>
          <a href="#sign-up" className="btn btn--primary btn--sm"><Lock /> Sign Up for Free</a>
        </div>

        <div className="story__art reveal" style={{ "--d": ".15s" }} aria-hidden="true">
          <span className="story__ring story__ring--3" />
          <span className="story__ring story__ring--2" />
          <span className="story__ring story__ring--1" />
          <span className="story__coin"><Bitcoin /></span>
          <span className="story__curl story__curl--a"><Curl /></span>
          <span className="story__curl story__curl--b"><Curl flip /></span>
        </div>
      </div>
    </section>
  );
}