import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Stats from "./components/Stats.jsx";
import Services from "./components/Services.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Payments from "./components/Payments.jsx";
import Features from "./components/Features.jsx";
import Advantages from "./components/Advantages.jsx";
import Benefit from "./components/Benefit.jsx";
import Affiliate from "./components/Affiliate.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Countries from "./components/Countries.jsx";
import Faq from "./components/Faq.jsx";
import Blog from "./components/Blog.jsx";
import PaymentGateways from "./components/PaymentGateways.jsx";
import Footer from "./components/Footer.jsx";
import Story from "./components/Story.jsx";
import Auth from "./components/Auth.jsx";

const TITLES = {
  home: "Inforisen – World's Best and Cheapest SMM Panel",
  signup: "Sign Up – Inforisen",
  signin: "Sign In – Inforisen",
};

const viewFromHash = (hash) =>
  hash === "#sign-up" ? "signup" : hash === "#sign-in" ? "signin" : "home";


export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );
  const [view, setView] = useState(() => viewFromHash(window.location.hash));

  useEffect(() => {
    const onHash = () => setView(viewFromHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.title = TITLES[view];
    if (view !== "home") window.scrollTo(0, 0);
  }, [view]);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  if (view !== "home") {
    return (
      <Auth
        key={view}
        mode={view}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    );
  }

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Stats />
        <Services />
        <HowItWorks />
        <Payments />
        <Features />
        <Story/>
        <Advantages />
        <Benefit />
        <Affiliate />
        <Testimonials />
        <Countries />
        <Faq />
        <Blog />
        <PaymentGateways />
        <Footer />
      </main>
    </>
  );
}
