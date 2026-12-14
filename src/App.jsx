
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import CompatibleModels from "./components/CompatibleModels";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Manufacturing trusted components since 1988</span>
          <span>New Delhi, India · Serving 15+ countries</span>
        </div>
      </div>

      <Navbar />

      <main>
        <Hero />
        <About />
        <Products />
        <WhyChooseUs />
        <CompatibleModels />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;
