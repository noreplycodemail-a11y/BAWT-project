import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import CoreImpact from "./components/CoreImpact";
import Commitments from "./components/Commitments";
import FocusAreas from "./components/FocusAreas";
import Impact from "./components/Impact";
import Team from "./components/Team";
import Footer from "./components/Footer";

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const revealElements = document.querySelectorAll("[data-reveal]");
    const pendingElements = new Set();
    const revealElement = (element) => {
      element.classList.add("is-visible");
      pendingElements.delete(element);
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    const initiallyVisible = [];
    document.documentElement.classList.add("reveal-ready");
    revealElements.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        initiallyVisible.push(element);
      } else {
        pendingElements.add(element);
        observer.observe(element);
      }
    });
    const revealPassedElements = () => {
      pendingElements.forEach((element) => {
        if (element.getBoundingClientRect().bottom < 0) {
          revealElement(element);
        }
      });
    };
    window.addEventListener("scroll", revealPassedElements, { passive: true });
    const revealFrame = window.requestAnimationFrame(() => {
      initiallyVisible.forEach((element) => element.classList.add("is-visible"));
    });

    return () => {
      window.cancelAnimationFrame(revealFrame);
      window.removeEventListener("scroll", revealPassedElements);
      observer.disconnect();
      document.documentElement.classList.remove("reveal-ready");
    };
  }, []);

  useEffect(() => {
    const updateScrollState = () => setShowBackToTop(window.scrollY > 500);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const scrollToTop = () => {
    const startY = window.scrollY;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const duration = Math.min(6500, Math.max(1800, startY * 1.5));
    const startedAt = performance.now();
    const animateScroll = (currentTime) => {
      const progress = Math.min((currentTime - startedAt) / duration, 1);
      const easedProgress = (1 - Math.cos(Math.PI * progress)) / 2;

      window.scrollTo({
        top: startY * (1 - easedProgress),
        behavior: "instant",
      });

      if (progress < 1) {
        window.requestAnimationFrame(animateScroll);
      }
    };

    window.requestAnimationFrame(animateScroll);
  };

  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <About />
        <CoreImpact />
        <Commitments />
        <FocusAreas />
        <Impact />
        <Team />
      </main>
      <Footer />
      <button
        className={`fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full border border-[#f2cf45]/60 bg-[#073f2b] text-xl font-bold text-[#f2cf45] shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-[#0d5037] ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={scrollToTop}
      >
        ↑
      </button>
    </>
  );
}
