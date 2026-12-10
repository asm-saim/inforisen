import { useEffect, useRef, useState } from "react";
import art from "../assets/affiliate/affiliate-art.png";
import google from "../assets/affiliate/google.png";
import trustpilot from "../assets/affiliate/trustpilot.png";
import facebook from "../assets/affiliate/facebook.png";

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Lock = () => (
  <svg width="12" height="14" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="1.5" y="6.5" width="11" height="8" rx="2" /><path d="M4 6.5V4.5a3 3 0 016 0v2" /></svg>
);
const Rate = () => (
  <svg className="stars" viewBox="0 0 110 20" aria-label="5 out of 5 stars" role="img">
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} transform={`translate(${i * 22} 0)`}>
        <path style={{ "--k": i }} fill="#ff8a3a"
          d="M10 0l2.6 6.4 6.9.5-5.3 4.5 1.7 6.7L10 14.4 4.1 18.1l1.7-6.7L.5 6.9l6.9-.5z" />
      </g>
    ))}
  </svg>
);

const REVIEWS = [
  { name: "Google", logo: google },
  { name: "Trustpilot", logo: trustpilot },
  { name: "Facebook", logo: facebook },
];

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

export default function Affiliate() {
  const [aRef, aSeen] = useSeen();
  const [wRef, wSeen] = useSeen();

  return (
    <>
      <section id="affiliate" ref={aRef} className={`aff ${aSeen ? "is-in" : ""}`}>
        <div className="aff__grid-bg" aria-hidden="true" />
        <div className="container aff__grid">
          <div className="aff__copy reveal">
            <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
            <span className="badge badge--mono">Affiliate &amp; Child Panel</span>
            <h2 className="aff__title">Want To Earn Money With <em>Affiliate &amp; Child Panel In Bangladesh?</em></h2>
            <p>If you're interested in partnering with us and starting to earn through our Affiliate or Child Panel program, this is the perfect opportunity for you. We provide high profit margins, a private child panel setup, and a super easy earning system — even if you have no technical skills.</p>
            <p>Contact Us Now &amp; Start Earning Instantly (Limited Offer).</p>
            <a href="#sign-up" className="btn btn--primary btn--sm"><Lock /> Sign Up for Free</a>
          </div>
          <div className="aff__art reveal" style={{ "--d": ".2s" }}>
            <img src={art} alt="Woman giving thumbs up beside a network of users and a control panel" width="560" height="560" loading="lazy" />
          </div>
        </div>
      </section>

      <section id="reviews" ref={wRef} className={`why ${wSeen ? "is-in" : ""}`}>
        <span className="why__streak why__streak--a" aria-hidden="true" />
        <span className="why__streak why__streak--b" aria-hidden="true" />
        <div className="container">
          <header className="feat__head reveal">
            <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
            <span className="badge badge--mono">Why Choose Us</span>
            <h2 className="feat__title" style={{ margin: "12px 0 0" }}>Why Users Choose Us?</h2>
          </header>
          <div className="why__grid">
            {REVIEWS.map((r, i) => (
              <article key={r.name} className="why__card" style={{ "--i": i }}>
                <img src={r.logo} alt={r.name} loading="lazy" />
                <Rate />
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
