import { useState } from "react";
import ThemeToggle from "./ThemeToggle.jsx";

const Tick = () => (
  <svg width="11" height="10" viewBox="0 0 12 10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M1 5.2L4.4 8.6L11 1.4" />
  </svg>
);

const BULLETS = [
  "4,562+ services across 12 social platforms",
  "Orders start within 1 minute of checkout",
  "5% instant bonus on every $100 deposit",
  "Free REST API for resellers and developers",
];

const STATS = [
  ["4,562+", "services"],
  ["2.4M+", "orders delivered"],
  ["$0.01", "per 1K"],
];

const COPY = {
  signup: {
    eyebrow: "Create account",
    headline: (
      <>
        Start growing in <span className="accent">under 2 minutes</span>
      </>
    ),
    title: "Create your free account",
    sub: "No setup fees, no card required. Pick a service and your first order can be live in a minute.",
    submit: "Create Account",
    switchText: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "#sign-in",
  },
  signin: {
    eyebrow: "Welcome back",
    headline: (
      <>
        Your dashboard is <span className="accent">one step away</span>
      </>
    ),
    title: "Sign in to Inforisen",
    sub: "Top up your balance, track live orders, and manage every service from one panel.",
    submit: "Sign In",
    switchText: "New to Inforisen?",
    switchLabel: "Create an account",
    switchHref: "#sign-up",
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Auth({ mode = "signup", theme, onToggleTheme }) {
  const signup = mode === "signup";
  const copy = COPY[signup ? "signup" : "signin"];

  const [values, setValues] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    remember: true,
    terms: false,
  });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState({ password: false, confirm: false });
  const [notice, setNotice] = useState("");
  const [done, setDone] = useState(false);

  const setField = (key) => (e) => {
    const { value, checked, type } = e.target;
    setValues((v) => ({ ...v, [key]: type === "checkbox" ? checked : value }));
    setErrors((errs) => (errs[key] ? { ...errs, [key]: "" } : errs));
  };

  const validate = () => {
    const next = {};
    if (signup && values.name.trim().length < 2) next.name = "Enter your full name.";
    if (!EMAIL_RE.test(values.email.trim())) next.email = "Enter a valid email address.";
    if (values.password.length < 8) next.password = "Use at least 8 characters.";
    if (signup && values.confirm !== values.password) next.confirm = "Passwords do not match.";
    if (signup && !values.terms) next.terms = "Please accept the Terms and Privacy Policy.";
    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setNotice("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setDone(true);
  };

  return (
    <div className="auth">
      <header className="auth__bar container">
        <a href="#home" className="auth__logo">Inforisen</a>
        <div className="auth__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a href="#home" className="auth__back">Back to site</a>
        </div>
      </header>

      <main className="auth__wrap container">
        <aside className="auth__brand">
          <p className="auth__eyebrow">{copy.eyebrow}</p>
          <h1 className="auth__headline">{copy.headline}</h1>
          <ul className="auth__bullets">
            {BULLETS.map((b) => (
              <li key={b}><span className="auth__tick"><Tick /></span>{b}</li>
            ))}
          </ul>
          <ul className="auth__stats">
            {STATS.map(([value, label]) => (
              <li className="auth__stat" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </aside>

        <section className="auth__card" aria-labelledby="auth-title">
          <h2 className="auth__title" id="auth-title">{copy.title}</h2>
          <p className="auth__sub">{copy.sub}</p>

          {done ? (
            <div className="auth__done" role="status">
              <span className="auth__tick auth__tick--lg"><Tick /></span>
              <h3>{signup ? "Account created" : "You're signed in"}</h3>
              <p>
                {signup
                  ? "This is a demo build, so no email was sent and no account was stored."
                  : "This is a demo build, so no real session was created."}
              </p>
              <a className="auth__link" href={signup ? "#sign-in" : "#home"}>
                {signup ? "Go to sign in" : "Back to the site"}
              </a>
            </div>
          ) : (
            <form className="auth__form" onSubmit={onSubmit} noValidate>
              {signup && (
                <div className="field">
                  <label className="field__label" htmlFor="name">Full name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="field__input"
                    placeholder="Alex Morgan"
                    autoComplete="name"
                    value={values.name}
                    onChange={setField("name")}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && <span className="field__error" id="name-error" role="alert">{errors.name}</span>}
                </div>
              )}

              <div className="field">
                <label className="field__label" htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="field__input"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={values.email}
                  onChange={setField("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && <span className="field__error" id="email-error" role="alert">{errors.email}</span>}
              </div>

              <div className="field">
                <label className="field__label" htmlFor="password">Password</label>
                <div className="field__control">
                  <input
                    id="password"
                    name="password"
                    type={show.password ? "text" : "password"}
                    className="field__input"
                    placeholder={signup ? "At least 8 characters" : "Your password"}
                    autoComplete={signup ? "new-password" : "current-password"}
                    value={values.password}
                    onChange={setField("password")}
                    aria-invalid={!!errors.password}
                    aria-describedby={errors.password ? "password-error" : undefined}
                  />
                  <button
                    type="button"
                    className="field__toggle"
                    onClick={() => setShow((s) => ({ ...s, password: !s.password }))}
                    aria-pressed={show.password}
                    aria-label={show.password ? "Hide password" : "Show password"}
                  >
                    {show.password ? "Hide" : "Show"}
                  </button>
                </div>
                {errors.password && <span className="field__error" id="password-error" role="alert">{errors.password}</span>}

                {!signup && (
                  <div className="auth__row">
                    <label className="auth__check" htmlFor="remember">
                      <input
                        id="remember"
                        type="checkbox"
                        checked={values.remember}
                        onChange={setField("remember")}
                      />
                      Remember me
                    </label>
                    <button
                      type="button"
                      className="auth__link"
                      onClick={() => setNotice("Password reset isn't available in this demo build.")}
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
              </div>

              {signup && (
                <>
                  <div className="field">
                    <label className="field__label" htmlFor="confirm">Confirm password</label>
                    <div className="field__control">
                      <input
                        id="confirm"
                        name="confirm"
                        type={show.confirm ? "text" : "password"}
                        className="field__input"
                        placeholder="Repeat your password"
                        autoComplete="new-password"
                        value={values.confirm}
                        onChange={setField("confirm")}
                        aria-invalid={!!errors.confirm}
                        aria-describedby={errors.confirm ? "confirm-error" : undefined}
                      />
                      <button
                        type="button"
                        className="field__toggle"
                        onClick={() => setShow((s) => ({ ...s, confirm: !s.confirm }))}
                        aria-pressed={show.confirm}
                        aria-label={show.confirm ? "Hide password" : "Show password"}
                      >
                        {show.confirm ? "Hide" : "Show"}
                      </button>
                    </div>
                    {errors.confirm && <span className="field__error" id="confirm-error" role="alert">{errors.confirm}</span>}
                  </div>

                  <label className="auth__check" htmlFor="terms">
                    <input
                      id="terms"
                      type="checkbox"
                      checked={values.terms}
                      onChange={setField("terms")}
                      aria-invalid={!!errors.terms}
                      aria-describedby={errors.terms ? "terms-error" : undefined}
                    />
                    <span>I agree to the <strong>Terms of Service</strong> and <strong>Privacy Policy</strong>.</span>
                  </label>
                  {errors.terms && <span className="field__error" id="terms-error" role="alert">{errors.terms}</span>}
                </>
              )}

              <button type="submit" className="btn btn--primary auth__submit">{copy.submit}</button>
              {notice && <p className="auth__notice" role="alert">{notice}</p>}

              <p className="auth__switch">
                {copy.switchText} <a href={copy.switchHref}>{copy.switchLabel}</a>
              </p>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
