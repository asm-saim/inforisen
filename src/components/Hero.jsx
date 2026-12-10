import heroImg from "../assets/hero-image.webp";
import heroBg from "../assets/hero-bg.webp";
import { useCountUp } from "../useCountUp.js";

const LockIcon = () => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <rect x="1.5" y="6.5" width="11" height="8" rx="2" />
    <path d="M4 6.5V4.5a3 3 0 016 0v2" />
  </svg>
);

export default function Hero() {
  const services = useCountUp(4562, 1600);
  const orders = useCountUp(2.4, 1600, 1);

  return (
    <section id="home" className="hero">
      <img className="hero__bg" src={heroBg} alt="" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="badge">World's #1 SMM PANEL</span>

          <h1 className="hero__title">
            <span className="line"><span>World's Best and</span></span>
            <span className="line accent"><span>Cheapest SMM Panel</span></span>
            <span className="line"><span>Services Provider</span></span>
          </h1>

          <p className="hero__text">
            {services}+ services across 12 platforms. {orders}M+ orders
            delivered. Starting at $0.01/1K. Orders begin in 1 minute.
          </p>
          <p className="hero__text hero__offer">
            Special Offer: Deposit $100 and get a 5% Bonus instantly.
          </p>

          <div className="hero__cta">
            <a href="#sign-in" className="btn btn--primary btn--sm"><LockIcon /> Sign In</a>
            <a href="#sign-up" className="btn btn--ghost btn--sm">Create An Account</a>
          </div>
        </div>

        <div className="hero__art">
          <img src={heroImg} alt="Smiling woman showing growth chart and social media platform icons" width="730" height="754" />
        </div>
      </div>
    </section>
  );
}
