import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches GSAP + ScrollTrigger entrance, stagger, and scrubbed parallax animations
 * scoped strictly to `sectionRef` with automatic React cleanup and reduced-motion safety.
 */
export function useHomeGsapSection(sectionRef) {
  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const scrollOpts = (trigger, start = "top 88%") => ({
        trigger,
        start,
        once: true,
      });

      gsap.utils.toArray("[data-gsap='up']", root).forEach((el) => {
        gsap.from(el, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: scrollOpts(el),
        });
      });

      gsap.utils.toArray("[data-gsap='left']", root).forEach((el) => {
        gsap.from(el, {
          x: -32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: scrollOpts(el),
        });
      });

      gsap.utils.toArray("[data-gsap='right']", root).forEach((el) => {
        gsap.from(el, {
          x: 32,
          opacity: 0,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: scrollOpts(el),
        });
      });

      gsap.utils.toArray("[data-gsap='scale']", root).forEach((el) => {
        gsap.from(el, {
          y: 22,
          scale: 0.96,
          opacity: 0,
          duration: 0.72,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: scrollOpts(el),
        });
      });

      gsap.utils.toArray("[data-gsap-group]", root).forEach((group) => {
        const items = group.querySelectorAll("[data-gsap-item]");
        if (!items.length) return;
        gsap.from(items, {
          y: 28,
          scale: 0.97,
          opacity: 0,
          duration: 0.68,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: scrollOpts(group, "top 86%"),
        });
      });

      gsap.utils.toArray("[data-gsap-rows]", root).forEach((group) => {
        const rows = group.querySelectorAll("[data-gsap-row]");
        if (!rows.length) return;
        gsap.from(rows, {
          x: 24,
          opacity: 0,
          duration: 0.58,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: scrollOpts(group, "top 86%"),
        });
      });

      gsap.utils.toArray("[data-gsap='scrub-y']", root).forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1,
            },
          },
        );
      });

      gsap.utils.toArray("[data-gsap='scrub-zoom']", root).forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.09 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "bottom 25%",
              scrub: 1.1,
            },
          },
        );
      });
    }, root);

    return () => ctx.revert();
  }, [sectionRef]);
}

export { gsap, ScrollTrigger };
