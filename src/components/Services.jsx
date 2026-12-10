import { useEffect, useRef, useState } from "react";
import fbArt from "../assets/facebook-art.webp";

const icons = import.meta.glob("../assets/platforms/*.png", { eager: true, import: "default" });
const icon = (id) => icons[`../assets/platforms/${id}.png`];

const ROW1 = [
  { id: "facebook", name: "Facebook" },
  { id: "instagram", name: "Instagram" },
  { id: "youtube", name: "YouTube" },
  { id: "linkedin", name: "LinkedIn" },
  { id: "x-twitter", name: "X (Twitter)", short: "X" },
  { id: "tiktok", name: "TikTok" },
];
const ROW2 = [
  { id: "telegram", name: "Telegram" },
  { id: "spotify", name: "Spotify" },
  { id: "sound-cloud", name: "Sound Cloud", short: "SoundCloud" },
  { id: "threads", name: "Threads" },
  { id: "discord", name: "Discord" },
  { id: "website-traffic", name: "Traffic", short: "Website Traffic" },
  { id: "shopee", name: "Shopee" },
];

const COPY = {
  facebook: "Use our Facebook SMM panel customized advertising and engagement methods to extend your reach and drive meaningful conversations on Facebook. It's essential to choose a reputable and trustworthy provider that prioritizes security and adheres to best practices to ensure the safety of your accounts.",
};
const copyFor = (p) =>
  COPY[p.id] ||
  `Grow your ${p.short || p.name} presence with our fast, affordable SMM panel services. Boost followers, engagement and reach with safe delivery methods from a reputable provider that protects your account and starts your orders within minutes.`;

const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);
const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);

export default function Services() {
  const [active, setActive] = useState(ROW1[0]);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const Tab = (p) => (
    <button
      key={p.id}
      role="tab"
      aria-selected={active.id === p.id}
      className={`svc-tab ${active.id === p.id ? "is-active" : ""}`}
      onClick={() => setActive(p)}
    >
      <img src={icon(p.id)} alt="" width="16" height="16" />
      {p.name}
    </button>
  );

  return (
    <section id="service" ref={ref} className={`svc ${seen ? "is-in" : ""}`}>
      <div className="container">
        <header className="svc__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={8} /><Star s={14} /><Star s={8} /></div>
          <span className="badge badge--mono">SMM Panel Services</span>
          <h2 className="svc__title">Our Affordable <em>SMM Panel Services</em> for Your Brand Success</h2>
          <p className="svc__sub">
            Our social media marketing panel services cover every major platform at prices starting at $0.01. Resellers, creators, and businesses use our panel to grow their follower base, increase engagement, and drive conversions without overspending on social media marketing.
          </p>
        </header>

        <div className="svc__tabs reveal" role="tablist" style={{ "--d": ".1s" }}>
          <div className="svc__row svc__row--6">{ROW1.map(Tab)}</div>
          <div className="svc__row svc__row--7">{ROW2.map(Tab)}</div>
        </div>

        <div className="svc__card reveal" style={{ "--d": ".2s" }}>
          <div className="svc__art" key={active.id}>
            {active.id === "facebook" ? (
              <img src={fbArt} alt="Woman with a laptop beside a Facebook logo, heart, target and rocket" />
            ) : (
              <div className="svc__art-alt" aria-hidden="true">
                <span className="blob" />
                <img src={icon(active.id)} alt="" />
                <i className="o o1" /><i className="o o2" /><i className="o o3" />
              </div>
            )}
          </div>
          <div className="svc__info" key={active.id + "t"}>
            <h3>Best SMM Panel for {active.short || active.name}</h3>
            <p>{copyFor(active)}</p>
            <a href="#service" className="btn btn--primary btn--sm">Our {active.short || active.name} Service <Arrow /></a>
          </div>
        </div>

        <div className="svc__more reveal">
          <a href="#service" className="btn btn--primary btn--sm">View More Services &amp; Prices <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
