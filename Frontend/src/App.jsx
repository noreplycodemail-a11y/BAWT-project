import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppRoutes from "./AppRoutes";

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      window.requestAnimationFrame(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth" });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key]);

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
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    const initiallyVisible = [];
    document.documentElement.classList.add("reveal-ready");
    revealElements.forEach((element) => {
      element.classList.remove("is-visible");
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
  }, [pathname]);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollableHeight > 0
          ? Math.min(100, Math.max(0, (scrollTop / scrollableHeight) * 100))
          : 0;

      setShowBackToTop(scrollTop > 500);
      setScrollProgress(progress);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, [pathname]);

  const scrollToTop = () => {
    const startY = window.scrollY;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }

    const duration = Math.min(1100, Math.max(450, startY * 0.35));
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
      <div
        className="fixed inset-x-0 top-0 z-[100] h-1 bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#073f2b] via-[#176f4e] to-[#f2cf45] transition-transform duration-150"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>
      <Navbar />
      <main id="top">
        <AppRoutes />
      </main>
      <Footer />
      <button
        className={`fixed bottom-5 right-4 z-50 grid h-14 w-14 place-items-center rounded-full p-1 shadow-xl transition duration-300 hover:-translate-y-1 md:bottom-6 md:right-6 ${
          showBackToTop
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!showBackToTop}
        tabIndex={showBackToTop ? 0 : -1}
        onClick={scrollToTop}
        style={{
          background: `conic-gradient(#176f4e ${scrollProgress}%, #dfe9e1 ${scrollProgress}% 100%)`,
        }}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#073f2b] text-center text-white">
          <span className="text-sm font-bold leading-none text-[#f2cf45]">↑</span>
        </span>
      </button>
    </>
  );
}
