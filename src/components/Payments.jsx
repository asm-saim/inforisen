import { useEffect, useRef, useState } from "react";

const logos = import.meta.glob("../assets/pay/*.png", { eager: true, import: "default" });
const logo = (n) => logos[`../assets/pay/${n}.png`];

// positions are % of the orbit stage (left / top) taken from the design
const METHODS = [
  { id: "amex", name: "American Express", x: 23.6, y: 20.4 },
  { id: "mastercard", name: "Mastercard", x: 77.6, y: 20.4 },
  { id: "rocket", name: "Rocket", x: 49.9, y: 38.8 },
  { id: "bkash", name: "bKash", x: 34.0, y: 61.3 },
  { id: "nagad", name: "Nagad", x: 65.9, y: 62.5 },
  { id: "visa", name: "Visa", x: 11.7, y: 74.6 },
  { id: "upay", name: "Upay", x: 89.7, y: 75.0 },
  { id: "unionpay", name: "UnionPay", x: 49.9, y: 90.4 },
];

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);
const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);

export default function Payments() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="payments" ref={ref} className={`pay ${seen ? "is-in" : ""}`}>
      <span className="pay__corner" aria-hidden="true" />
      <div className="container">
        <header className="pay__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={6} /></div>
          <span className="badge badge--mono">Payment Methods</span>
          <h2 className="pay__title">
            <em>10+ Payment Methods Available</em>
            For International User and Local Users
          </h2>
          <p className="pay__text">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet, Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS gateways.
          </p>
          <a href="#sign-up" className="btn btn--primary btn--sm">Create An Account <Arrow /></a>
        </header>

        <div className="pay__stage">
          <span className="pay__ring pay__ring--outer" />
          <span className="pay__ring pay__ring--inner" />

          <svg className="pay__dots" viewBox="0 0 700 240" aria-hidden="true">
            <defs>
              <path id="po" d="M0 163a350 76 0 1 0 700 0a350 76 0 1 0 -700 0" />
              <path id="pi" d="M70 76a280 76 0 1 0 560 0a280 76 0 1 0 -560 0" />
            </defs>
            {[0, 1, 2].map((i) => (
              <ellipse key={"o" + i} rx="4.5" ry="3" fill="#fff" opacity=".95">
                <animateMotion dur="40s" begin={`${-i * 13.3}s`} repeatCount="indefinite" rotate="auto"><mpath href="#po" /></animateMotion>
              </ellipse>
            ))}
            {[0, 1, 2].map((i) => (
              <ellipse key={"i" + i} rx="4.5" ry="3" fill="#fff" opacity=".95">
                <animateMotion dur="32s" begin={`${-i * 10.6}s`} repeatCount="indefinite" rotate="auto" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#pi" /></animateMotion>
              </ellipse>
            ))}
          </svg>

          {METHODS.map((m, i) => (
            <div
              key={m.id}
              className="pay__logo"
              style={{ left: `${m.x}%`, top: `${m.y}%`, "--i": i }}
            >
              <img src={logo(m.id)} alt={m.name} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
