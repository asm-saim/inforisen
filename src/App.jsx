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

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
      />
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
