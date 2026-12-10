import { useEffect, useRef, useState } from "react";

/*
  To use real cover images: put them in src/assets/blog/, import them here
  (e.g. import smm from "../assets/blog/smm-panel.webp") and set `img: smm`.
  Posts without `img` fall back to a gradient cover.
*/
const POSTS = [
  {
    slug: "what-is-smm-panel",
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "What is SMM Panel? Why SMM Panels are important in 2024?",
    excerpt: "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a platform that lets you buy followers, likes and views from one dashboard.",
    cover: "linear-gradient(160deg, #4f7fd1 0%, #7c6bf0 45%, #5b47e0 100%)",
    glow: "rgba(255, 200, 240, .55)",
  },
  {
    slug: "tiktok-smm-panel-thailand",
    tag: "Marketing",
    date: "Sunday, 08 Mar 2026",
    title: "Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from",
    excerpt: "Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments, this guide covers it all.",
    cover: "linear-gradient(160deg, #e9b9f2 0%, #d9d0f7 50%, #a9d6f5 100%)",
    glow: "rgba(255, 120, 190, .45)",
  },
  {
    slug: "facebook-smm-panel-bangladesh",
    tag: "Smm Panel",
    date: "Sunday, 08 Mar 2026",
    title: "Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh",
    excerpt: "Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the Facebook SMM panel.",
    cover: "linear-gradient(160deg, #a64df2 0%, #6f7cf5 45%, #1a0f4d 100%)",
    glow: "rgba(120, 140, 255, .55)",
  },
];

const Star = ({ s }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" /></svg>
);
const Arrow = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="M2 10L10 2M4 2h6v6" /></svg>
);

export default function Blog() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="blog" ref={ref} className={`blog ${seen ? "is-in" : ""}`}>
      <div className="container">
        <header className="feat__head reveal">
          <div className="svc__stars" aria-hidden="true"><Star s={6} /><Star s={16} /><Star s={9} /></div>
          <span className="badge badge--mono">Our Blogs</span>
          <h2 className="feat__title">Recently Posted <em>Blog</em></h2>
          <p className="feat__text">This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results.</p>
        </header>

        <div className="blog__grid">
          {POSTS.map((p, i) => (
            <article key={p.slug} className="blog__card reveal" style={{ "--d": `${0.1 + i * 0.12}s` }}>
              <a href={`#blog/${p.slug}`} className="blog__media" aria-label={p.title}>
                {p.img ? (
                  <img src={p.img} alt="" loading="lazy" />
                ) : (
                  <span className="blog__cover" style={{ "--cover": p.cover, "--glow": p.glow }} aria-hidden="true" />
                )}
                <span className="blog__tag">{p.tag}</span>
              </a>
              <time className="blog__date">{p.date}</time>
              <h3 className="blog__title"><a href={`#blog/${p.slug}`}>{p.title}</a></h3>
              <p className="blog__excerpt">{p.excerpt}</p>
              <a href={`#blog/${p.slug}`} className="blog__more">Read More <Arrow /></a>
            </article>
          ))}
        </div>

        <div className="blog__cta reveal" style={{ "--d": ".3s" }}>
          <a href="#blog" className="btn btn--primary btn--sm">View Our All Blog Post <Arrow /></a>
        </div>
      </div>
    </section>
  );
}