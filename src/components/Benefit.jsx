import { useEffect, useMemo, useRef, useState } from "react";

const ITEMS = [
  { title: "Digital Marketing Agencies", text: "Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins." },
  { title: "E-commerce & Local Businesses", text: "Build trust before the first purchase. Social proof on your pages, posts and ads helps shoppers and local customers pick you over competitors, and our low-cost services let you grow visibility without a large marketing budget." },
  { title: "Influencers & Content Creators", text: "Reach the numbers brands look for. Boost followers, views and engagement so your content gets noticed faster by audiences, algorithms and sponsors, with delivery that looks natural and steady." },
  { title: "Musicians & Artists", text: "Give new releases a stronger start. Increase plays, followers and shares on Spotify, SoundCloud, YouTube and more, so your music reaches listeners, playlists and labels sooner." },
  { title: "Startups & New Brands", text: "Launch with credibility. A healthy audience and active engagement make a new brand look established from day one, while affordable pricing keeps your early budget focused on the product." },
  { title: "Non-Profits & Event Organisers", text: "Spread the word further. Raise awareness for campaigns and events with extra reach and engagement, so more people see, share and show up for what you are doing." },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);

function Waves() {
  const paths = useMemo(() => {
    const out = [];
    for (let i = 0; i < 46; i++) {
      let d = "";
      for (let x = 0; x <= 1920; x += 40) {
        const t = x / 1920;
        const y = 120 + t * 330 + Math.sin(t * 5 + i * 0.07) * (60 + t * 70) * (1 + i * 0.012) + i * 7.5 - Math.sin(t * 3) * 40;
        d += (x ? "L" : "M") + x + " " + y.toFixed(1);
      }
      out.push(d);
    }
    return out;
  }, []);
  return (
    <svg className="ben__waves" viewBox="0 0 1920 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke="rgba(255,122,26,.26)" strokeWidth="1">
        {paths.map((d, i) => <path key={i} d={d} style={{ animationDelay: `${-i * 0.35}s` }} />)}
      </g>
    </svg>
  );
}

export default function Benefit() {
  const [open, setOpen] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="benefit" ref={ref} className={`ben ${seen ? "is-in" : ""}`}>
      <Waves />
      <div className="container ben__grid">
        <div className="ben__left reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">Who can benefit</span>
          <h2 className="ben__title"><em>Who Can Benefit</em> From Our SMM Services?</h2>
          <p>From solo creators to large agencies, our panel serves anyone who needs faster, more reliable social media growth at a price that makes sense for their budget.</p>
          <a href="#sign-up" className="btn btn--primary btn--sm">Don't Wait <Arrow /></a>
        </div>

        <div className="ben__acc reveal" style={{ "--d": ".15s" }}>
          {ITEMS.map((it, i) => {
            const on = open === i;
            return (
              <div key={it.title} className={`acc ${on ? "is-open" : ""}`}>
                <button className="acc__head" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <span>{it.title}</span>
                  <i className="acc__ico" aria-hidden="true" />
                </button>
                <div className="acc__body"><div><p>{it.text}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
