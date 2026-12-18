import { useEffect, useRef, useState } from "react";

/** Reusable pure-Tailwind utility strings for interactive motion effects */
export const SECTION_SEAM_CLASS =
  "relative before:pointer-events-none before:absolute before:top-0 before:left-1/2 before:z-20 before:h-[4px] before:w-[min(180px,42%)] before:-translate-x-1/2 before:rounded-b-full before:bg-gradient-to-r before:from-[#fde047] before:via-[#ca8a04] before:to-[#f2cf45]";

export const BTN_SHIMMER_CLASS =
  "relative isolate overflow-hidden after:pointer-events-none after:absolute after:-inset-y-[40%] after:-left-[60%] after:w-[45%] after:-skew-x-[22deg] after:-translate-x-[120%] after:bg-gradient-to-r after:from-transparent after:via-white/40 after:to-transparent after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:translate-x-[380%] focus-visible:after:translate-x-[380%]";

export const SPOTLIGHT_CARD_CLASS =
  "relative overflow-hidden after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:opacity-0 after:transition-opacity after:duration-300 after:[background:radial-gradient(340px_circle_at_var(--mx,50%)_var(--my,50%),var(--spotlight-color,rgb(242_207_69/16%)),transparent_65%)] hover:after:opacity-100";

export const TILT_CARD_CLASS =
  "transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] [@media(hover:hover)]:hover:[transform:perspective(900px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]";

export const OSCAR_BORDER_CLASS =
  "pointer-events-none absolute inset-3.5 z-10 scale-[1.06] rounded border-[1.5px] border-[#f2cf45]/75 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100";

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
