import { useEffect, useRef, useState } from "react";

const imgs = import.meta.glob("../assets/adv/*.png", { eager: true, import: "default" });
const img = (n) => imgs[`../assets/adv/${n}.png`];

const ITEMS = [
  { icon: "quality", title: "High-Quality Engagements", text: "Every service on our panel delivers real-looking engagement backed by both real accounts and bot-based sources, whichever fits your goal. Drop rates stay below 5% across most services, meaning the numbers you order hold after delivery. Whether you need volume at speed or quality that lasts, both options are available on the same panel." },
  { icon: "range", title: "Wide Range of Services", text: "From Instagram and TikTok to LinkedIn, Spotify, Discord, Threads, and even website traffic, our SMM panel covers every major platform in one place. No need to juggle multiple providers for different campaigns." },
  { icon: "dashboard", title: "User-Friendly Dashboard", text: "Everything runs from one dashboard: add funds, place orders, track deliveries, check refunds, raise support tickets, and stay updated on announcements, all from desktop or mobile. No complicated navigation, no switching between pages. First-time users find their way around without any guidance" },
  { icon: "cost", title: "Cost-Effective SMM Services (From $0.01)", text: "You do not need a big budget to grow on social media. Every service on our panel starts at just $0.01, with a minimum order of 100 units, so you can test any service without overspending. Regular buyers get exclusive discounts, and bulk orders run at wholesale rates, meaning the more you order, the more you save." },
  { icon: "payment", title: "10+ methods Payment Systems", text: "Pay your way with Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, CellFin, MTB, Dmoney, MCash, and more. Whether you are paying from Bangladesh or anywhere internationally, a familiar option is always available. Every deposit is instant and fee-free, verified through Pay Station and EPS gateways." },
  { icon: "order", title: "Orders start in 1 minute", text: "Most orders start within 1 minute of placement. Every service page lists its own delivery speed upfront, so you always know what to expect before ordering. No guessing, no waiting around for updates, just place your order and watch it run live from your dashboard." },
  { icon: "support", title: "Avg response under 5 minutes (24/7 Support)", text: "Our support team is available around the clock across Telegram and Facebook. Reach us on Telegram, and most responses come back instantly maximum wait time is 5 minutes. Whether you are troubleshooting an order at midnight or managing a campaign over the weekend, someone is always ready. Support is available in English, Bangla, Hindi, and Urdu." },
  { icon: "refund", title: "Refund Opportunity", text: "Every order on our panel is covered. If your order fails, delivers partially, or runs into a payment issue, you are eligible for a refund, no exceptions. Submit your request directly from the dashboard or contact our support team, and the amount gets credited to your panel balance within 12 hours. Every service qualifies, no fine print." },
  { icon: "country", title: "Country-Specific Services", text: "Not all engagement is equal. Our panel offers country-specific services across 20+ countries, including the USA, UK, India, Brazil, the Arab, and more. So, your followers, likes, and views come from the audience that actually matters to your campaign." },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);

export default function Advantages() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.08 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="advantages" ref={ref} className={`adv ${seen ? "is-in" : ""}`}>
      <span className="adv__glow adv__glow--l" aria-hidden="true" />
      <span className="adv__glow adv__glow--r" aria-hidden="true" />
      <span className="adv__band" aria-hidden="true" />
      <div className="container">
        <header className="feat__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">The key Power</span>
          <h2 className="feat__title">Advantages of Using <em>Our Top SMM Panels Services</em></h2>
          <p className="feat__text">Every order you place on our premium SMM panel comes backed by quality delivery, competitive pricing, and support that keeps your campaigns running without interruption.</p>
        </header>

        <div className="adv__grid">
          {ITEMS.map((it, i) => (
            <article key={it.title} className="adv__card" style={{ "--i": i % 3 + Math.floor(i / 3) }}>
              <span className="adv__icon"><img src={img(it.icon)} alt="" width="46" height="46" loading="lazy" /></span>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
            </article>
          ))}
        </div>

        <div className="adv__cta reveal">
          <a href="#sign-up" className="btn btn--primary btn--sm">Buy Now <Arrow /></a>
        </div>
      </div>
    </section>
  );
}
