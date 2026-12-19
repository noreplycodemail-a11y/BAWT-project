import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import heroCenterImg from "../../assets/hero-mewly-center.jpg";
import agriThumb from "../../assets/focus-agriculture.jpg";
import empowerThumb from "../../assets/focus-empowerment.jpg";
import envThumb from "../../assets/focus-environment.jpg";
import { BTN_SHIMMER_CLASS } from "../utils/motion";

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

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let frameId = 0;

    const applyParallax = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const span = Math.max(section.offsetHeight * 0.9, 380);
      const progress = Math.min(1, Math.max(0, window.scrollY / span));

      if (copyRef.current) {
        copyRef.current.style.transform = `translate3d(0, ${(-progress * 30).toFixed(1)}px, 0)`;
        copyRef.current.style.opacity = `${(1 - progress * 0.6).toFixed(3)}`;
      }
      if (centerRef.current) {
        centerRef.current.style.transform = `translate3d(0, ${(-progress * 16).toFixed(1)}px, 0)`;
        centerRef.current.style.opacity = `${(1 - progress * 0.3).toFixed(3)}`;
      }
      if (stackRef.current) {
        stackRef.current.style.transform = `translate3d(0, ${(-progress * 36).toFixed(1)}px, 0)`;
        stackRef.current.style.opacity = `${(1 - progress * 0.5).toFixed(3)}`;
      }
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(applyParallax);
      }
    };

    applyParallax();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#fafaf9] [background-image:radial-gradient(ellipse_at_52%_60%,rgba(200,173,114,0.12),transparent_62%)] px-4 pt-5 pb-0 sm:px-6 sm:pt-12 sm:pb-0 lg:flex lg:min-h-[calc(100svh-84px)] lg:items-center"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-3 sm:gap-6 lg:grid-cols-[1.02fr_1.05fr_0.75fr] lg:gap-8">
        {/* Left Zone: Executive Minimal Typography */}
        <div
          ref={copyRef}
          className="relative z-20 mx-auto max-w-lg text-center will-change-[transform,opacity] sm:mx-0 sm:text-left lg:pb-12"
        >
          {/* Corporate Credential Pill */}
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3 py-1 text-[10.5px] font-semibold tracking-wide text-[#334155] shadow-2xs sm:px-3.5 sm:py-1.5 sm:text-[11px] animate-[hero-enter-right_620ms_150ms_cubic-bezier(0.22,1,0.36,1)_both]">
            <ShieldCheck size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
            <span>Registered Welfare Trust · Est. 2023</span>
          </p>

          {/* Clean Crisp Display Headline (Minimal 3-Line Mobile Lockup) */}
          <h1 className="mt-3.5 text-[1.78rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0f172a] sm:mt-5 sm:text-5xl sm:leading-[1.09] lg:text-[3.3rem] animate-[hero-enter-left_700ms_240ms_cubic-bezier(0.22,1,0.36,1)_both]">
            Because Every{" "}
            <br className="hidden sm:inline" />
            Community Deserves
            <br />
            <span className="text-[#8f7239]">Lasting Dignity.</span>
          </h1>

          {/* Concise Mobile Tagline & Full Desktop Executive Subtitle */}
          <p className="mx-auto mt-2.5 max-w-[30ch] text-[13px] leading-snug text-[#475569] sm:hidden animate-[hero-enter-right_700ms_340ms_cubic-bezier(0.22,1,0.36,1)_both]">
            Advancing rural farming, youth skills &amp; community wellbeing.
          </p>
          <p className="mt-5 hidden max-w-md text-[15.5px] leading-relaxed text-[#475569] sm:block animate-[hero-enter-right_700ms_340ms_cubic-bezier(0.22,1,0.36,1)_both]">
            Structured grassroots programs advancing farmer resilience, ecological stewardship, youth skilling, and family wellbeing.
          </p>

          {/* Clean Corporate Action Row (Single Pill + Subtle Link on Phone) */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:mt-8 sm:justify-start sm:gap-3.5 animate-[hero-enter-left_700ms_440ms_cubic-bezier(0.22,1,0.36,1)_both]">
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

        {/* Center Zone: Seamless Neutral Portrait (Zero Loud Floating Orbs) */}
        <div
          ref={centerRef}
          className="relative flex items-end justify-center self-end will-change-[transform,opacity] animate-[hero-mask-up_820ms_150ms_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          <img
            src={heroCenterImg}
            alt="Rural community farmer holding a healthy green sapling"
            className="relative z-10 max-h-[260px] w-auto object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_at_center,black_48%,transparent_75%)] sm:max-h-[440px] lg:max-h-[540px]"
          />
        </div>

        {/* Right Zone: Interactive Editorial Photo Deck (Fanned Spread on Hover, No Links) */}
        <div
          ref={stackRef}
          className="relative hidden items-center justify-center will-change-[transform,opacity] lg:flex animate-[hero-enter-right_820ms_320ms_cubic-bezier(0.22,1,0.36,1)_both]"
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
                  className={`absolute w-[232px] cursor-default select-none overflow-hidden rounded-xl border bg-white p-1 ${
                    isCardHovered
                      ? "border-[#8f7239] shadow-[0_24px_48px_rgba(15,23,42,0.18)]"
                      : isSpread || slot === 0
                        ? "border-[#e2e8f0] shadow-[0_18px_38px_rgba(15,23,42,0.12)]"
                        : "border-[#e2e8f0] shadow-[0_10px_24px_rgba(15,23,42,0.08)]"
                  }`}
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={card.src}
                      alt={card.alt}
                      draggable={false}
                      className={`aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out ${
                        isCardHovered ? "scale-105" : "scale-100"
                      }`}
                    />
                    <div
                      className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f172a]/75 via-[#0f172a]/25 to-transparent px-3 py-2 transition-opacity duration-400 ${
                        isSpread ? "opacity-100" : "opacity-0"
                      }`}
                    >
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.12em] text-white/95">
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
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-2 py-1 text-[9.5px] font-semibold text-white">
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
