import { useEffect, useRef, useState } from "react";
import bg from "../assets/faq-bg.webp";

const FAQS = [
  { q: "What is an SMM panel?", a: "An SMM panel is an online platform where you can buy social media services, such as followers, likes, views, comments, and more, for platforms like Instagram, TikTok, YouTube, Facebook, and others. Resellers, agencies, and creators use SMM panels to grow social media presence faster and at a lower cost than traditional marketing." },
  { q: "Is my account safe? Do you need my password?", a: "Your account is safe. We never ask for your password, only the public link or username of the profile or post you want to grow. Delivery methods follow platform best practices to keep your accounts protected." },
  { q: "How fast does delivery start?", a: "Most orders start within 1 minute of placement. Each service page lists its own delivery speed, so you always know what to expect before ordering, and you can track progress live from your dashboard." },
  { q: "Do you offer refills?", a: "Yes. Services marked with a refill guarantee are topped up automatically if the numbers drop within the guarantee period. You can request a refill directly from your dashboard." },
  { q: "Can I get a refund?", a: "Yes. If an order fails or is only partially delivered, the remaining amount is credited back to your panel balance within 12 hours. Submit a request from the dashboard or contact support." },
  { q: "What is drip feed delivery?", a: "Drip feed spreads your order over time in smaller batches, so growth looks natural and avoids sudden spikes that could flag your account. Larger orders use it by default on supported services." },
  { q: "What is the minimum order?", a: "Services start at $0.01 per 1K, and most have a minimum order of 100 units, so you can test any service without overspending. Each service page shows its exact minimum and maximum." },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);

export default function Faq() {
  const [open, setOpen] = useState(0);
  const [seen, setSeen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="faq" ref={ref} className={`faq ${seen ? "is-in" : ""}`}>
      <div className="faq__bg" style={{ backgroundImage: `url(${bg})` }} aria-hidden="true" />
      <div className="container faq__grid">
        <div className="faq__left reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">Frequently Asked Question</span>
          <h2 className="ben__title"><em>Most Asked Questions</em><br />On Our SMM Panel</h2>
          <p>See our replies to some of the most asked questions about SMM panels.</p>
          <a href="#contact-us" className="btn btn--primary btn--sm">Contact Us <Arrow /></a>
        </div>

        <div className="faq__list reveal" style={{ "--d": ".15s" }}>
          {FAQS.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className={`acc ${on ? "is-open" : ""}`}>
                <button className="acc__head" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <span>{f.q}</span>
                  <i className="acc__ico" aria-hidden="true" />
                </button>
                <div className="acc__body"><div><p>{f.a}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}