const COLS = [
  { h: "Quick Links", links: [["Home", "#home"], ["Services", "#service"], ["Sign Up", "#sign-up"]] },
  { h: "Help", links: [["API", "#api"], ["Payment Method", "#payment-method"], ["Blog", "#blog"], ["Tutorial Video", "#tutorial-video"]] },
  { h: "Our Services", links: [["Facebook SMM Panel", "#service"], ["Youtube SMM Channel", "#service"], ["TikTok SMM Channel", "#service"], ["X(Twitter) SMM Channel", "#service"], ["Telegram SMM Channel", "#service"], ["Spotify SMM Channel", "#service"]] },
  { h: "Service Area", links: [["SMM Panel BD", "#"], ["SMM Panel UK", "#"], ["SMM Panel India", "#"], ["SMM Panel Indonesia", "#"], ["SMM Panel Thailand", "#"], ["SMM Panel Pakistan", "#"]] },
];

const SOCIAL = [
  { n: "Facebook", href: "#", c: "#3b6fe0", d: "M13 21v-7h2.4l.4-3H13V9.2c0-.9.3-1.5 1.5-1.5H16V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9V11H7.5v3H10v7z" },
  { n: "Instagram", href: "#", c: "#e1306c", d: "M8 4h8a4 4 0 014 4v8a4 4 0 01-4 4H8a4 4 0 01-4-4V8a4 4 0 014-4zm4 4.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm4.6-2a.9.9 0 100 1.8.9.9 0 000-1.8z" },
  { n: "LinkedIn", href: "#", c: "#2f78c4", d: "M5 9h3v10H5zm1.5-4.5a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM10 9h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.5 2 3.5 4.5V19h-3v-5c0-1.2 0-2.6-1.6-2.6S13 12.7 13 14v5h-3z" },
  { n: "X", href: "#", c: "#e8e8e8", d: "M4 4h4.2l4.2 5.700L17.5 4H20l-6.400 7.300L20.5 20h-4.200l-4.600-6.200L6.200 20H3.700l7-8z" },
  { n: "Reddit", href: "#", c: "#d9d9d9", d: "M12 3a9 9 0 100 18 9 9 0 000-18zm3.800 5.200l-2.300 6.600-5.100 2 2.100-5.900z" },
  { n: "Telegram", href: "#", c: "#2aa3e0", d: "M20.5 4.500L3.600 11c-.9.4-.9 1 0 1.300l4.300 1.300 1.700 5c.2.6.4.700.9.700.4 0 .6-.2.8-.4l2.200-2.100 4.300 3.200c.8.400 1.400.2 1.600-.7L22 5.800c.3-1.200-.4-1.700-1.500-1.300zM9 13.200l8.200-5.100c.4-.2.700-.1.400.2L10.800 14.500l-.3 3.300z" },
];

export default function Footer() {
  return (
    <footer className="ft" id="contact-us">
      <div className="container ft__top">
        <div className="ft__brand">
          <a href="#home" className="ft__logo">Inforisen</a>
          <p>We are the World's best and cheapest wholesale SMM Panel services provider. All of our panels are cost-effective and genuine, with no bots or fake content.</p>
        </div>
        <div className="ft__follow">
          <h4>Follow Us On Social Media</h4>
          <ul>
            {SOCIAL.map((s) => (
              <li key={s.n}>
                <a href={s.href} aria-label={s.n} style={{ color: s.c }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container">
        <div className="ft__grid">
          <div className="ft__col ft__col--addr">
            <h4>Address</h4>
            <p>Daffodil Smart City, Birulia, Savar, Dhaka-1216, Bangladesh</p>
            <h4 className="ft__email">Email</h4>
            <a href="mailto:info@dummy.com">info@dummy.com</a>
          </div>
          {COLS.map((c) => (
            <nav key={c.h} className="ft__col" aria-label={c.h}>
              <h4>{c.h}</h4>
              <ul>{c.links.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
            </nav>
          ))}
        </div>

        <div className="ft__legal">
          <span>© Copyright 2026 inforisen | Owned and Operated by IT ORM | Trade License (TRAD/CHTG/001212/2025)</span>
          <span className="ft__policy"><a href="#privacy-policy">Privacy Policy</a><a href="#terms">Terms &amp; Conditions</a></span>
        </div>
      </div>

      <div className="ft__stage" aria-hidden="true">
        <span className="ft__big">Inforisen</span>
        <span className="ft__big ft__big--ref">Inforisen</span>
        <i className="ft__lines" />
        <i className="ft__light" />
      </div>
    </footer>
  );
}