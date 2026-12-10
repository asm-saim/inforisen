import { useEffect, useRef, useState } from "react";

/*
  Real logos: put them in src/assets/gateways/, import them here and add `img`
  to the item (e.g. { name: "Visa", img: visa }). Items without `img` render a
  coloured wordmark so the grid works out of the box.
*/
const PAYSTATION = [
  { name: "VISA", color: "#2a6fd6", style: "italic" },
  { name: "Mastercard", dots: true },
  { name: "AMERICAN EXPRESS", color: "#1a8be0", small: true },
  { name: "UnionPay", color: "#1fa0b8" },
  { name: "বিকাশ", color: "#e2136e" },
  { name: "নগদ", color: "#f26a21" },
  { name: "রকেট", color: "#8c3494" },
  { name: "উপায়", color: "#1a56c4", tile: "#fff" },
  { name: "OK", color: "#ffd21f", style: "italic" },
  { name: "tap", color: "#fff", tile: "#18a34a", round: true },
  { name: "Islamic Wallet", color: "#1b7f5a", tile: "#fff", small: true },
  { name: "CellFin", color: "#16874b", tile: "#fff" },
  { name: "MTB", color: "#e5202e" },
  { name: "citytouch", color: "#fff", tile: "#e5202e", small: true },
  { name: "Dmoney", color: "#c9c4c0" },
  { name: "MCash", color: "#2ea84a" },
];

const EPS = [
  { name: "VISA", color: "#2a6fd6", style: "italic" },
  { name: "Mastercard", dots: true },
  { name: "AMERICAN EXPRESS", color: "#1a8be0", small: true },
  { name: "Bangla QR", color: "#2fa88a" },
  { name: "UnionPay", color: "#1fa0b8" },
  { name: "রকেট", color: "#8c3494" },
  { name: "OK", color: "#ffd21f", style: "italic" },
  { name: "বিকাশ", color: "#e2136e" },
  { name: "tap", color: "#fff", tile: "#18a34a", round: true },
  { name: "meghna pay", color: "#2a6fd6", small: true },
  { name: "নগদ", color: "#f26a21" },
  { name: "MCash", color: "#2ea84a" },
  { name: "উপায়", color: "#1a56c4", tile: "#fff" },
  { name: "CellFin", color: "#16874b", tile: "#fff" },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);

function Tile({ m }) {
  return (
    <li className="gw__tile" title={m.name}>
      {m.img ? (
        <img src={m.img} alt={m.name} loading="lazy" />
      ) : m.dots ? (
        <span className="gw__mc" role="img" aria-label={m.name}><i /><i /></span>
      ) : (
        <span
          className={`gw__mark ${m.small ? "is-small" : ""} ${m.tile ? "has-tile" : ""} ${m.round ? "is-round" : ""}`}
          style={{ color: m.color, background: m.tile, fontStyle: m.style }}
        >{m.name}</span>
      )}
    </li>
  );
}

function Frame({ title, list, cols }) {
  return (
    <div className="gw__frame reveal" style={{ "--cols": cols }}>
      <div className="gw__title">{title}</div>
      <ul className="gw__grid">{list.map((m, i) => <Tile key={m.name + i} m={m} />)}</ul>
    </div>
  );
}

export default function PaymentGateways() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="payment-method" ref={ref} className={`gw ${seen ? "is-in" : ""}`}>
      <div className="container">
        <Frame
          cols={8}
          list={PAYSTATION}
          title={<><small>Verified by</small><b className="gw__ps">Pay<sub>station</sub></b></>}
        />
        <Frame
          cols={7}
          list={EPS}
          title={<><span className="gw__with">Pay With</span><b className="gw__eps">EPS</b></>}
        />
      </div>
    </section>
  );
}