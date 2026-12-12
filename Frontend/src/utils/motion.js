import { useEffect, useRef, useState } from "react";

/**
 * Updates CSS custom properties (--mx, --my) and optional 3D micro-tilt (--rx, --ry)
 * on pointer move without triggering React re-renders.
 */
export function handleSpotlightMove(event, tiltStrength = 0) {
  const target = event.currentTarget;
  const rect = target.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  target.style.setProperty("--mx", `${x}px`);
  target.style.setProperty("--my", `${y}px`);

  if (tiltStrength > 0) {
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    target.style.setProperty("--rx", `${(-py * tiltStrength).toFixed(2)}deg`);
    target.style.setProperty("--ry", `${(px * tiltStrength).toFixed(2)}deg`);
  }
}

/**
 * Resets 3D tilt variables when the pointer leaves a card.
 */
export function resetSpotlightTilt(event) {
  const target = event.currentTarget;
  target.style.setProperty("--rx", "0deg");
  target.style.setProperty("--ry", "0deg");
}

/**
 * Animates a numeric value from 0 up to `target` once the attached ref enters the viewport.
 */
export function useCountUp(target, duration = 1400) {
  const ref = useRef(null);
  const [value, setValue] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      setValue(target);
      return;
    }

    const startAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const startedAt = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setValue(Math.round(target * eased));
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      };

      window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, value };
}

/**
 * Tracks which section ID is currently near the top/middle of the viewport for Navbar ScrollSpy.
 */
export function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");

  useEffect(() => {
    const updateActive = () => {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = sectionIds[0] ?? "";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= marker) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, [sectionIds]);

  return activeId;
}
