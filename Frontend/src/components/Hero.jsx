import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import heroCenterImg from "../../assets/hero-farmer.png";
import agriThumb from "../../assets/focus-agriculture.jpg";
import empowerThumb from "../../assets/focus-empowerment.jpg";
import envThumb from "../../assets/focus-environment.jpg";
import { BTN_SHIMMER_CLASS } from "../utils/motion";
import { gsap } from "../utils/gsapHome";

const stackPhotos = [
  {
    src: agriThumb,
    alt: "Farmers collaborating on sustainable agriculture",
    label: "Agriculture",
  },
  {
    src: empowerThumb,
    alt: "Women and youth participating in skill workshops",
    label: "Empowerment",
  },
  {
    src: envThumb,
    alt: "Community-stewarded sapling plantation drive",
    label: "Environment",
  },
];

const spreadPositions = [
  { x: -16, y: -172, rotate: -3, scale: 0.96 },
  { x: 18, y: 0, rotate: 0.5, scale: 0.98 },
  { x: -14, y: 172, rotate: 3, scale: 0.96 },
];

export default function Hero() {
  const [activeCard, setActiveCard] = useState(1);
  const [isSpread, setIsSpread] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const sectionRef = useRef(null);
  const centerRef = useRef(null);
  const copyRef = useRef(null);
  const stackRef = useRef(null);

  useEffect(() => {
    if (isSpread) return;
    const timer = window.setInterval(() => {
      setActiveCard((prev) => (prev + 1) % stackPhotos.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isSpread]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      // Synchronized Hero Intro Timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        clearProps: "transform",
      })
        .from(
          centerRef.current,
          {
            y: 34,
            scale: 0.97,
            opacity: 0,
            duration: 0.86,
            clearProps: "transform",
          },
          "-=0.55",
        )
        .from(
          stackRef.current,
          {
            x: 40,
            opacity: 0,
            duration: 0.82,
            clearProps: "transform",
          },
          "-=0.65",
        );

      // Multi-Plane ScrollTrigger Scrub Parallax
      if (copyRef.current) {
        gsap.to(copyRef.current, {
          y: -38,
          opacity: 0.4,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }
      if (centerRef.current) {
        gsap.to(centerRef.current, {
          y: -20,
          opacity: 0.78,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }
      if (stackRef.current) {
        gsap.to(stackRef.current, {
          y: -48,
          opacity: 0.55,
          ease: "none",
          immediateRender: false,
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#fafaf9] px-4 pt-5 pb-0 sm:px-6 sm:pt-10 sm:pb-0 lg:flex lg:min-h-[min(calc(100svh-84px),650px)] lg:items-end"
    >
      {/* Full-Width Diffused Warm Champagne Ambient Background (Spread Evenly Across Hero) */}
      <div
        className="pointer-events-none absolute inset-0 z-0 [background:radial-gradient(ellipse_95%_85%_at_50%_45%,rgba(226,204,154,0.22)_0%,rgba(241,228,195,0.14)_48%,transparent_85%),radial-gradient(ellipse_60%_70%_at_12%_25%,rgba(214,190,138,0.12)_0%,transparent_72%),radial-gradient(ellipse_60%_70%_at_88%_70%,rgba(214,190,138,0.12)_0%,transparent_72%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-3 sm:gap-6 lg:grid-cols-[1.02fr_1.05fr_0.75fr] lg:items-stretch lg:gap-8">
        {/* Left Zone: Executive Minimal Typography */}
        <div
          ref={copyRef}
          className="relative z-20 mx-auto max-w-lg self-center text-center will-change-[transform,opacity] sm:mx-0 sm:text-left lg:pb-10"
        >
          {/* Corporate Credential Pill */}
          <p className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3 py-1 text-[10.5px] font-semibold tracking-wide text-[#334155] shadow-2xs sm:px-3.5 sm:py-1.5 sm:text-[11px]">
            <ShieldCheck size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
            <span>Registered Welfare Trust · Est. 2023</span>
          </p>

          {/* Clean Crisp Display Headline (Minimal 3-Line Mobile Lockup) */}
          <h1 className="hero-stagger mt-3.5 text-[1.78rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0f172a] sm:mt-5 sm:text-5xl sm:leading-[1.09] lg:text-[3.3rem]">
            Because Every{" "}
            <br className="hidden sm:inline" />
            Community Deserves
            <br />
            <span className="text-[#8f7239]">Lasting Dignity.</span>
          </h1>

          {/* Concise Mobile Tagline & Full Desktop Executive Subtitle */}
          <p className="hero-stagger mx-auto mt-2.5 max-w-[30ch] text-[13px] leading-snug text-[#475569] sm:hidden">
            Advancing rural farming, youth skills &amp; community wellbeing.
          </p>
          <p className="hero-stagger mt-5 hidden max-w-md text-[15.5px] leading-relaxed text-[#475569] sm:block">
            Structured grassroots programs advancing farmer resilience, ecological stewardship, youth skilling, and family wellbeing.
          </p>

          {/* Clean Corporate Action Row (Single Pill + Subtle Link on Phone) */}
          <div className="hero-stagger mt-4 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:justify-start sm:gap-3.5">
            <Link
              to="/activities"
              className={`${BTN_SHIMMER_CLASS} group inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:px-6 sm:py-3 sm:text-[13.5px]`}
            >
              Explore Our Work
              <ArrowRight
                size={15}
                className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to="/partner"
              className="inline-flex items-center px-1 py-2 text-xs font-semibold text-[#334155] underline decoration-[#cbd5e1] underline-offset-4 transition-colors duration-200 hover:text-[#0f172a] sm:rounded-full sm:border sm:border-[#cbd5e1] sm:bg-white sm:px-5 sm:py-3 sm:text-[13.5px] sm:text-[#0f172a] sm:no-underline sm:hover:border-[#0f172a] sm:hover:bg-[#f8fafc]"
            >
              CSR &amp; Partnerships
            </Link>
          </div>
        </div>

        {/* Center Zone: Seamless Transparent PNG Portrait + Diffused Animated Color Aura Behind */}
        <div
          ref={centerRef}
          className="relative flex items-end justify-center self-end will-change-[transform,opacity]"
        >
          {/* Diffused Animated Multi-Tone Color Aura & Subtle Halo Rings */}
          <div
            className="pointer-events-none absolute inset-x-[-24%] bottom-[6%] top-[4%] z-0 flex items-center justify-center"
            aria-hidden="true"
          >
            {/* Warm Champagne Amber Drift */}
            <div className="absolute h-[210px] w-[210px] -translate-x-10 -translate-y-6 rounded-full bg-[#e2c68d]/45 blur-[52px] animate-[orb-drift_11s_ease-in-out_infinite] sm:h-[310px] sm:w-[310px] sm:blur-[74px]" />
            {/* Muted Botanical Sage Drift (Sapling & Logo Harmony) */}
            <div className="absolute h-[200px] w-[200px] translate-x-12 translate-y-4 rounded-full bg-[#9ebb95]/38 blur-[56px] animate-[aura-drift-alt_13s_ease-in-out_infinite] sm:h-[290px] sm:w-[290px] sm:blur-[78px]" />
            {/* Cool Pearl-Slate Depth Mist */}
            <div className="absolute h-[190px] w-[190px] -translate-y-10 translate-x-4 rounded-full bg-[#b8cce0]/38 blur-[54px] animate-[orb-drift_15s_ease-in-out_infinite_reverse] sm:h-[270px] sm:w-[270px] sm:blur-[74px]" />

            {/* Outer Concentric Orbital Ring */}
            <div className="relative flex h-[230px] w-[230px] items-center justify-center rounded-full border border-dashed border-[#8f7239]/25 animate-[slow-spin_42s_linear_infinite] sm:h-[345px] sm:w-[345px] lg:h-[400px] lg:w-[400px]">
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#8f7239]/55" />
              <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#7c9473]/60" />
            </div>

            {/* Inner Subtle Hairline Ring */}
            <div className="absolute h-[185px] w-[185px] rounded-full border border-[#cbd5e1]/50 animate-[ring-breathe_9s_ease-in-out_infinite] sm:h-[275px] sm:w-[275px] lg:h-[320px] lg:w-[320px]" />
          </div>

          <img
            src={heroCenterImg}
            alt="Rural community farmer holding a healthy green sapling"
            className="relative z-10 max-h-[245px] w-auto object-contain object-bottom [mask-image:linear-gradient(to_bottom,black_88%,transparent_100%)] sm:max-h-[400px] lg:max-h-[505px]"
          />
        </div>

        {/* Right Zone: Interactive Editorial Photo Deck (Fanned Spread on Hover, No Links) */}
        <div
          ref={stackRef}
          className="relative hidden items-center justify-center self-center will-change-[transform,opacity] lg:flex lg:pb-4"
        >
          <div
            onMouseLeave={() => {
              setIsSpread(false);
              setHoveredIdx(null);
            }}
            className="relative flex h-[500px] w-full max-w-[270px] items-center justify-center"
          >
            {stackPhotos.map((card, idx) => {
              const slot = (idx - activeCard + stackPhotos.length) % stackPhotos.length;
              const isCardHovered = isSpread && hoveredIdx === idx;
              const hasOtherHover = isSpread && hoveredIdx !== null && hoveredIdx !== idx;

              let x = 0;
              let y = 0;
              let rotate = 0;
              let scale = 1;
              let zIndex = 20;
              let opacity = 1;

              if (!isSpread) {
                if (slot === 0) {
                  zIndex = 30;
                } else if (slot === 1) {
                  x = 10;
                  y = 74;
                  rotate = 2.5;
                  scale = 0.85;
                  zIndex = 10;
                  opacity = 0.84;
                } else {
                  x = -10;
                  y = -74;
                  rotate = -2.5;
                  scale = 0.85;
                  zIndex = 10;
                  opacity = 0.84;
                }
              } else {
                const pos = spreadPositions[idx];
                x = isCardHovered ? 0 : pos.x;
                y = pos.y;
                rotate = isCardHovered ? 0 : pos.rotate;
                scale = isCardHovered ? 1.05 : hasOtherHover ? 0.94 : pos.scale;
                zIndex = isCardHovered ? 40 : 20 + idx;
                opacity = hasOtherHover ? 0.86 : 1;
              }

              const delay = isSpread && !isCardHovered ? idx * 45 : 0;

              return (
                <div
                  key={card.label}
                  onMouseEnter={() => {
                    setIsSpread(true);
                    setHoveredIdx(idx);
                    setActiveCard(idx);
                  }}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{
                    transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${scale})`,
                    zIndex,
                    opacity,
                    transition: `transform 680ms cubic-bezier(0.22, 1.12, 0.36, 1) ${delay}ms, opacity 460ms ease ${delay}ms, border-color 300ms ease, box-shadow 420ms ease`,
                  }}
                  className={`absolute w-[232px] cursor-default select-none overflow-hidden rounded-lg border bg-white p-1 ${
                    isCardHovered
                      ? "border-[#8f7239] shadow-[0_24px_48px_rgba(15,23,42,0.18)]"
                      : isSpread || slot === 0
                        ? "border-[#e2e8f0] shadow-[0_18px_38px_rgba(15,23,42,0.12)]"
                        : "border-[#e2e8f0] shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
                  }`}
                >
                  <div className="relative overflow-hidden rounded-md">
                    <img
                      src={card.src}
                      alt={card.alt}
                      draggable={false}
                      className={`aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out ${
                        isCardHovered ? "scale-105" : "scale-100"
                      }`}
                    />
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 border-t border-white/60 bg-white/90 px-3 py-1.5 backdrop-blur-sm transition-opacity duration-400 ${
                        isSpread ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#0f172a]">
                        {card.label}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablet Compact 3-Thumbnail Strip (Hidden on Small Phone for Minimalism) */}
        <div className="hidden sm:grid sm:grid-cols-3 sm:gap-2 sm:pb-6 lg:hidden animate-[hero-mask-up_700ms_300ms_cubic-bezier(0.22,1,0.36,1)_both]">
          {stackPhotos.map((card, idx) => (
            <div
              key={card.label}
              onClick={() => setActiveCard(idx)}
              className={`relative overflow-hidden rounded-lg border bg-white p-0.5 shadow-sm transition-all duration-300 ${
                idx === activeCard ? "border-[#8f7239]" : "border-[#e2e8f0]"
              }`}
            >
              <div className="relative overflow-hidden rounded-md">
                <img
                  src={card.src}
                  alt={card.alt}
                  draggable={false}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 border-t border-white/60 bg-white/90 px-2 py-1 text-[9.5px] font-bold text-[#0f172a] backdrop-blur-sm">
                  {card.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
