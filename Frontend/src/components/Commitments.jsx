import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Sprout,
  Users,
} from "lucide-react";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";
import { gsap, ScrollTrigger } from "../utils/gsapHome";

const commitments = [
  {
    title: "Environmental stewardship",
    line: "Afforestation & climate care.",
    icon: Leaf,
  },
  {
    title: "Local ownership",
    line: "Self-sustaining FPOs & SHGs.",
    icon: Users,
  },
  {
    title: "Inclusive welfare",
    line: "Dignified support for every family.",
    icon: HeartHandshake,
  },
  {
    title: "Education & skills",
    line: "Practical, future-ready learning.",
    icon: GraduationCap,
  },
  {
    title: "Livelihood growth",
    line: "Independent incomes for rural youth.",
    icon: Sprout,
  },
  {
    title: "Community health",
    line: "Accessible care & wellness.",
    icon: HeartPulse,
  },
];

const petalAngles = [0, 72, 144, 216, 288];

export default function Commitments() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  const activeItem = commitments[activeIndex];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(".commit-header", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".commit-header",
          start: "top 86%",
          once: true,
        },
      });

      // Desktop: Pin Entire Split Stage for Relaxed Pacing + Multi-Round Emblem Spin
      mm.add("(min-width: 1024px)", () => {
        const wrapEl = section.querySelector("#pin-emblem-wrap");
        if (!wrapEl) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            scrub: 1.3,
            pin: true,
            pinSpacing: true,
            trigger: wrapEl,
            start: "50% 54%",
            end: "+=460",
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                commitments.length - 1,
                Math.floor(self.progress * commitments.length),
              );
              setActiveIndex(idx);
            },
          },
        });

        tl.to(
          "#pin-emblem-svg",
          {
            rotateZ: 1080,
            ease: "none",
          },
          0,
        ).to(
          "#pin-emblem-ring",
          {
            rotateZ: -360,
            ease: "none",
          },
          0,
        );
      });

      // Mobile / Tablet: Smooth Multi-Round Scrub Rotation without Pinning
      mm.add("(max-width: 1023px)", () => {
        gsap.to("#pin-emblem-svg", {
          rotateZ: 720,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.4,
          },
        });
      });

      // Right commitments cards subtle individual entrance (never stuck at opacity 0)
      gsap.utils.toArray(".commit-card", section).forEach((card) => {
        gsap.fromTo(
          card,
          { y: 18, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 94%",
              once: true,
            },
          },
        );
      });

      ScrollTrigger.sort();
    }, section);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="commitments"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-x-clip border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-12 sm:px-6 sm:py-18 md:py-24`}
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Section Header */}
        <div className="commit-header mb-8 flex flex-col gap-4 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155] shadow-2xs">
              <CheckCircle2 size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
              <span>How We Work</span>
            </p>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:text-5xl">
              Our <span className="text-[#8f7239]">commitments</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#475569] sm:text-base">
            Six principles guiding sustainable, community-owned progress.
          </p>
        </div>

        {/* GSAP Pinned Windmill Emblem + Commitments Split */}
        <div
          id="pin-emblem-wrap"
          className="grid items-center gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-12"
        >
          {/* Left Stage: Rotating 5-Sector Welfare Emblem */}
          <div id="pin-emblem" className="w-full min-w-0">
            <div className="flex flex-col items-center rounded-xl border border-[#e2e8f0] bg-white p-6 text-center shadow-[0_20px_50px_rgba(15,23,42,0.06)] sm:p-7">
              {/* Rotating 5-Petal Welfare Pinwheel SVG */}
              <div className="relative flex h-44 w-44 items-center justify-center sm:h-56 sm:w-56">
                <div
                  id="pin-emblem-ring"
                  className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#cbd5e1] will-change-transform"
                  aria-hidden="true"
                />
                <svg
                  id="pin-emblem-svg"
                  viewBox="0 0 220 220"
                  className="h-full w-full will-change-transform"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="petal-slate" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0f172a" />
                      <stop offset="100%" stopColor="#334155" />
                    </linearGradient>
                    <linearGradient id="petal-champagne" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8f7239" />
                      <stop offset="100%" stopColor="#d6be8a" />
                    </linearGradient>
                    <linearGradient id="petal-sage" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#5e7756" />
                      <stop offset="100%" stopColor="#9ebb95" />
                    </linearGradient>
                    <linearGradient id="petal-stone" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#64748b" />
                      <stop offset="100%" stopColor="#cbd5e1" />
                    </linearGradient>
                    <linearGradient id="petal-gold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#a6884a" />
                      <stop offset="100%" stopColor="#e5d3a7" />
                    </linearGradient>
                  </defs>

                  <g transform="translate(110, 110)">
                    {petalAngles.map((angle, idx) => {
                      const fills = [
                        "url(#petal-slate)",
                        "url(#petal-champagne)",
                        "url(#petal-sage)",
                        "url(#petal-stone)",
                        "url(#petal-gold)",
                      ];
                      return (
                        <g key={angle} transform={`rotate(${angle})`}>
                          <path
                            d="M 0,-6 C 24,-22 44,-54 22,-84 C 6,-94 -12,-78 -10,-46 C -8,-24 -4,-12 0,-6 Z"
                            fill={fills[idx]}
                            opacity="0.95"
                          />
                        </g>
                      );
                    })}
                    {/* Clean Hub Center */}
                    <circle cx="0" cy="0" r="13" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
                    <circle cx="0" cy="0" r="4.5" fill="#8f7239" />
                  </g>
                </svg>
              </div>

              {/* Synced Live Principle Indicator */}
              <div className="mt-4 w-full border-t border-[#e2e8f0] pt-5">
                <span className="inline-block rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#8f7239]">
                  {String(activeIndex + 1).padStart(2, "0")} / 06 · Active Principle
                </span>
                <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#0f172a] sm:text-xl">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                  {activeItem.line}
                </p>

                <Link
                  to="/activities"
                  className={`${BTN_SHIMMER_CLASS} group mt-5 inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-6 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:px-7 sm:py-3 sm:text-sm`}
                >
                  Explore our work
                  <ArrowUpRight
                    size={15}
                    className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Compact Minimal Commitments List */}
          <div className="min-w-0 space-y-2.5">
            {commitments.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeIndex === index;

              return (
                <div
                  key={item.title}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={`commit-card group cursor-pointer rounded-xl border p-3.5 transition-all duration-300 sm:px-5 sm:py-3.5 ${
                    isActive
                      ? "border-[#8f7239]/60 bg-white shadow-[0_14px_32px_rgba(15,23,42,0.07)]"
                      : "border-[#e2e8f0] bg-white/90 hover:border-[#cbd5e1] hover:bg-white hover:shadow-[0_10px_24px_rgba(15,23,42,0.05)]"
                  }`}
                >
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-300 sm:h-11 sm:w-11 ${
                        isActive
                          ? "border-[#0f172a] bg-[#0f172a] text-[#d6be8a]"
                          : "border-[#e2e8f0] bg-[#fafaf9] text-[#0f172a]"
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-sm font-bold tracking-tight transition-colors duration-300 sm:text-lg ${
                            isActive ? "text-[#8f7239]" : "text-[#0f172a]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <span
                          className={`shrink-0 text-xs font-bold tracking-wider sm:text-sm ${
                            isActive ? "text-[#8f7239]" : "text-[#94a3b8]"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {item.line}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
