import { useEffect, useRef, useState } from "react";

const ITEMS = [
  { side: "l", title: "Best SMM Panel in the USA", text: "YouTube dominates social media growth in the US market. inforisen covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster." },
  { side: "r", title: "Best SMM Panel in India", text: "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market." },
  { side: "l", title: "Best SMM Panel in Bangladesh", text: "bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction." },
  { side: "r", title: "Best SMM Panel in the UK", text: "Facebook remains the dominant platform for UK businesses and brands. inforisen provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns." },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);

const Flags = () => (
  <div className="cty__flags" aria-hidden="true">
    <svg viewBox="0 0 58 34"><rect width="58" height="34" fill="#fff" />{[0, 2, 4, 6, 8, 10, 12].map((i) => <rect key={i} y={i * 2.6} width="58" height="2.6" fill="#c8202f" />)}<rect width="26" height="18.2" fill="#2b3a8c" /><g fill="#fff">{[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => <circle key={r + "-" + c} cx={3 + c * 5} cy={3 + r * 4.4} r=".9" />))}</g></svg>
    <svg viewBox="0 0 58 34"><rect width="58" height="11.4" fill="#ff9933" /><rect y="11.3" width="58" height="11.4" fill="#fff" /><rect y="22.6" width="58" height="11.4" fill="#138808" /><circle cx="29" cy="17" r="4.2" fill="none" stroke="#2b3a8c" strokeWidth=".9" /><circle cx="29" cy="17" r=".8" fill="#2b3a8c" /></svg>
    <svg viewBox="0 0 58 34"><rect width="58" height="34" fill="#13613f" /><circle cx="26" cy="17" r="10" fill="#c1272d" /></svg>
    <svg viewBox="0 0 58 34"><rect width="58" height="34" fill="#fff" /><rect x="25" width="8" height="34" fill="#ce1124" /><rect y="13" width="58" height="8" fill="#ce1124" /></svg>
  </div>
);

export default function Countries() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="countries" ref={ref} className={`cty ${seen ? "is-in" : ""}`}>
      <div className="container">
        <header className="feat__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">SMM Panel Provider</span>
          <h2 className="feat__title">Best SMM Panel Provider <em>By Countries</em></h2>
          <p className="feat__text">The best SMM panel provider by country varies based on specific needs and preferences, but several stand out in key regions</p>
        </header>

        <div className="cty__tl">
          <span className="cty__line" aria-hidden="true" />
          {ITEMS.map((it, i) => (
            <div key={it.title} className={`cty__row cty__row--${it.side}`} style={{ "--i": i }}>
              <article className="cty__card">
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </article>
              <span className="cty__dot" aria-hidden="true" />
            </div>
          ))}
        </div>

        <div className="cty__sum reveal">
          <p>These providers excel in their respective countries by offering tailored solutions, understanding local dynamics, and delivering results that meet the unique needs of businesses and individuals in the <em>UK, USA, India, and Bangladesh.</em></p>
          <Flags />
        </div>
      </div>
    </section>
  );
}
