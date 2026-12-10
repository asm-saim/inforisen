import { useEffect, useRef, useState } from "react";
import zin from "../assets/avatars/zin.png";
import emily from "../assets/avatars/emily.png";

const TEXT = "I've been using inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!";
const REVIEWS = [
  { name: "Zin Min Khant", role: "Business Owner", img: zin, text: TEXT },
  { name: "Emily", role: "Social Media Influencer", img: emily, text: TEXT },
  { name: "Zin Min Khant", role: "Business Owner", img: zin, text: TEXT },
  { name: "Emily", role: "Social Media Influencer", img: emily, text: TEXT },
  { name: "Zin Min Khant", role: "Business Owner", img: zin, text: TEXT },
  { name: "Emily", role: "Social Media Influencer", img: emily, text: TEXT },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Five = () => (
  <span className="tm__stars" role="img" aria-label="5 out of 5 stars">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} width="11" height="11" viewBox="0 0 20 20"><path fill="currentColor" d="M10 0l2.6 6.4 6.9.5-5.3 4.5 1.7 6.7L10 14.4 4.1 18.1l1.7-6.7L.5 6.9l6.9-.5z" /></svg>
    ))}
  </span>
);

export default function Testimonials() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [per, setPer] = useState(2);
  const [paused, setPaused] = useState(false);
  const max = REVIEWS.length - per;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const f = () => setPer(window.innerWidth < 760 ? 1 : 2);
    f();
    window.addEventListener("resize", f);
    return () => window.removeEventListener("resize", f);
  }, []);

  useEffect(() => { setIdx((i) => Math.min(i, max)); }, [max]);

  useEffect(() => {
    if (!seen || paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIdx((i) => (i >= max ? 0 : i + 1)), 4200);
    return () => clearInterval(t);
  }, [seen, paused, max]);

  const pct = max ? (idx / max) * 100 : 0;

  return (
    <section id="testimonials" ref={ref} className={`tm ${seen ? "is-in" : ""}`}>
      <div className="container">
        <header className="feat__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">Testimonial</span>
          <h2 className="feat__title">Client feedback on our<br /><em>Cheap SMM Panel Services</em></h2>
          <p className="feat__text">Nothing speaks louder than the voices of satisfied customers. At inforisen, we pride ourselves on the positive impacts we've made on our clients.</p>
        </header>
      </div>

      <div className="tm__view" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="tm__track" style={{ "--idx": idx, "--per": per }}>
          {REVIEWS.map((r, i) => {
            const on = i >= idx && i < idx + per;
            return (
              <figure key={i} className={`tm__item ${on ? "is-on" : ""}`} onClick={() => setIdx(Math.min(i, max))}>
                <blockquote className="tm__card">
                  <Five />
                  <p>{r.text}</p>
                </blockquote>
                <figcaption className="tm__who">
                  <img src={r.img} alt="" width="44" height="44" loading="lazy" />
                  <span><b>{r.name}</b><small>{r.role}</small></span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="container">
        <div className="tm__bar" style={{ "--p": `${pct}%` }}>
          <input type="range" min="0" max={max} step="1" value={idx} onChange={(e) => setIdx(+e.target.value)} aria-label="Browse testimonials" />
          <i className="tm__fill" /><i className="tm__ticks" />
        </div>
      </div>
    </section>
  );
}
