import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroCharityBg from "../../assets/hero-charity.jpg";
import { BTN_SHIMMER_CLASS } from "../utils/motion";

const headlineRotations = [
  { word: "Impact", label: "Community Welfare", focus: "welfare" },
  { word: "Growth", label: "Farmer Support", focus: "farming" },
  { word: "Futures", label: "Green Ecology", focus: "environment" },
  { word: "Skills", label: "Youth & Education", focus: "education" },
];

const TYPE_STEP_MS = 70;
const HOLD_MS = 2100;
const ERASE_STEP_MS = 45;

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayedWord, setDisplayedWord] = useState(headlineRotations[0].word);
  const isInitialMountRef = useRef(true);
  const sectionRef = useRef(null);
  const bgLayerRef = useRef(null);
  const copyLayerRef = useRef(null);
  const scrollHintRef = useRef(null);

  const current = headlineRotations[wordIndex];
  const initialMount = isInitialMountRef.current;
  const cycleMs =
    (initialMount ? 0 : current.word.length * TYPE_STEP_MS) +
    HOLD_MS +
    current.word.length * ERASE_STEP_MS;

  useEffect(() => {
    const targetWord = headlineRotations[wordIndex].word;
    const timeouts = [];
    let delay = 0;

    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
    } else {
      setDisplayedWord("");
      for (let i = 1; i <= targetWord.length; i += 1) {
        delay += TYPE_STEP_MS;
        const slice = targetWord.slice(0, i);
        timeouts.push(window.setTimeout(() => setDisplayedWord(slice), delay));
      }
    }

    delay += HOLD_MS;

    for (let i = targetWord.length - 1; i >= 0; i -= 1) {
      delay += ERASE_STEP_MS;
      const slice = targetWord.slice(0, i);
      timeouts.push(window.setTimeout(() => setDisplayedWord(slice), delay));
    }

    timeouts.push(
      window.setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % headlineRotations.length);
      }, delay),
    );

    return () => timeouts.forEach((id) => window.clearTimeout(id));
  }, [wordIndex]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    let frameId = 0;

    const applyParallax = () => {
      frameId = 0;
      const section = sectionRef.current;
      if (!section) return;

      const span = Math.max(section.offsetHeight * 0.85, 360);
      const progress = Math.min(1, Math.max(0, window.scrollY / span));

      if (bgLayerRef.current) {
        bgLayerRef.current.style.transform = `translate3d(0, ${(-progress * 26).toFixed(1)}px, 0) scale(${(1.03 + progress * 0.03).toFixed(3)})`;
        bgLayerRef.current.style.opacity = `${(1 - progress * 0.28).toFixed(3)}`;
      }

      if (copyLayerRef.current) {
        copyLayerRef.current.style.transform = `translate3d(0, ${(-progress * 44).toFixed(1)}px, 0)`;
        copyLayerRef.current.style.opacity = `${(1 - progress * 0.72).toFixed(3)}`;
      }

      if (scrollHintRef.current) {
        scrollHintRef.current.style.opacity = `${Math.max(0, 1 - progress * 3.5).toFixed(3)}`;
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

  const renderDomainWord = (label, key) => {
    const isActive = current.focus === key;
    return (
      <span
        className={`relative inline-block transition-colors duration-500 ${
          isActive ? "font-semibold text-[#f2cf45]" : "text-white/90"
        }`}
      >
        {label}
        <span
          className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left rounded-full bg-[#f2cf45] transition-transform duration-500 ${
            isActive ? "scale-x-100" : "scale-x-0"
          }`}
          aria-hidden="true"
        />
      </span>
    );
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[520px] flex-col justify-center overflow-hidden bg-[#1b140b] px-4 py-14 text-white sm:min-h-[calc(100svh-104px)] sm:px-6 sm:py-20"
    >
      {/* Warm Golden-Hour Documentary Background (Scroll-Linked Parallax) */}
      <div
        ref={bgLayerRef}
        className="pointer-events-none absolute inset-0 overflow-hidden will-change-[transform,opacity]"
        aria-hidden="true"
      >
        <img
          src={heroCharityBg}
          alt=""
          className="h-full w-full object-cover object-[68%_center] sm:object-center"
        />
        {/* Left-Weighted Warm Scrim for Bold White Typography while Preserving Golden Sunlight */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#161008]/78 via-[#1f170c]/38 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161008]/55 via-transparent to-[#161008]/20" />
      </div>

      {/* Left-Aligned Editorial Display Copy (Scroll-Linked Slide & Fade) */}
      <div
        ref={copyLayerRef}
        className="relative z-10 mx-auto w-full max-w-7xl will-change-[transform,opacity]"
      >
        <div className="max-w-2xl text-left">
          {/* Staggered Stacked Uppercase Eyebrow Lines */}
          <div className="text-xs font-medium uppercase leading-[1.5] tracking-[.22em] text-white/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] sm:text-lg sm:leading-[1.45]">
            <span className="block animate-[hero-mask-up_560ms_40ms_cubic-bezier(0.22,1,0.36,1)_both]">
              Brothers &amp; Associates
            </span>
            <span className="block animate-[hero-mask-up_560ms_140ms_cubic-bezier(0.22,1,0.36,1)_both]">
              Welfare Trust
            </span>
            <span className="mt-0.5 inline-flex items-center gap-2.5 text-[#f2cf45] animate-[hero-mask-up_560ms_240ms_cubic-bezier(0.22,1,0.36,1)_both]">
              <span>Since 2023</span>
              <span
                className="h-[2px] w-8 origin-left bg-[#f2cf45] animate-[hero-line-grow_720ms_420ms_cubic-bezier(0.22,1,0.36,1)_both]"
                aria-hidden="true"
              />
            </span>
          </div>

          {/* Giant Display Title with Typewriter Text + Sleek Golden Blinking Cursor */}
          <h1 className="mt-4 text-[2.85rem] font-black uppercase leading-[0.94] tracking-[-0.02em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:mt-5 sm:text-7xl lg:text-[5.25rem]">
            <span className="block animate-[hero-mask-up_720ms_180ms_cubic-bezier(0.22,1,0.36,1)_both]">
              Lasting
            </span>
            <span className="mt-1 inline-flex min-h-[1em] items-center">
              <span className="bg-gradient-to-r from-white via-[#fef9c3] to-[#f2cf45] bg-[length:200%_auto] bg-clip-text text-transparent animate-[gradient-flow_5s_ease-in-out_infinite]">
                {displayedWord}
              </span>
              <span
                className="ml-1.5 inline-block h-[0.82em] w-[3px] rounded-xs bg-[#f2cf45] shadow-[0_0_12px_rgba(242,207,69,0.85)] animate-[pulse_0.9s_ease-in-out_infinite] sm:ml-2 sm:w-[4px]"
                aria-hidden="true"
              />
            </span>
          </h1>

          {/* Synced Highlight Subtitle */}
          <p className="mt-4 max-w-md text-xs font-normal leading-relaxed text-white/90 drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)] sm:mt-5 sm:text-base animate-[hero-mask-up_700ms_300ms_cubic-bezier(0.22,1,0.36,1)_both]">
            Grassroots action in {renderDomainWord("farming", "farming")},{" "}
            {renderDomainWord("environment", "environment")},{" "}
            {renderDomainWord("education", "education")}, and{" "}
            {renderDomainWord("community welfare", "welfare")}.
          </p>

          {/* Synced Thin Golden Timer Bar Above CTA */}
          <div className="mt-5 max-w-[240px] sm:mt-6 sm:max-w-[270px] animate-[hero-mask-up_700ms_340ms_cubic-bezier(0.22,1,0.36,1)_both]">
            <div className="mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[.16em] text-white/75">
              <span className="text-[#f2cf45]">{current.label}</span>
              <span className="tabular-nums">
                0{wordIndex + 1} / 0{headlineRotations.length}
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                key={wordIndex}
                className="h-full w-full origin-left bg-[#f2cf45] animate-[slide-progress_linear_forwards]"
                style={{ animationDuration: `${cycleMs}ms` }}
              />
            </div>
          </div>

          {/* Clean Rectangular CTA Row */}
          <div className="mt-3.5 flex flex-wrap items-center gap-3 sm:mt-4 animate-[hero-mask-up_700ms_380ms_cubic-bezier(0.22,1,0.36,1)_both]">
            <Link
              to="/activities"
              className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-[3px] bg-[#f2cf45] px-5 py-3 text-xs font-extrabold uppercase tracking-[.12em] text-[#0b1324] shadow-[0_12px_28px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fde047] sm:px-7 sm:py-3.5 sm:text-[13px]`}
            >
              Explore Our Work
              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
              />
            </Link>
            <Link
              to="/partner"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] border border-white/40 bg-black/25 px-5 py-3 text-xs font-bold uppercase tracking-[.1em] text-white backdrop-blur-sm transition-all duration-300 hover:border-[#f2cf45] hover:bg-black/45 hover:text-[#f2cf45] sm:px-6 sm:py-3.5 sm:text-[13px]"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </div>

      {/* Floating Bottom Scroll Hint */}
      <div ref={scrollHintRef} className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 sm:bottom-6">
        <a
          href="#trust-overview"
          aria-label="Scroll to explore"
          className="group grid h-8 w-8 place-items-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#f2cf45] hover:bg-[#f2cf45] hover:text-[#0b1324] sm:h-9 sm:w-9 animate-[hero-mask-up_700ms_460ms_cubic-bezier(0.22,1,0.36,1)_both,gentle-float_2.6s_ease-in-out_1s_infinite]"
        >
          <ArrowDown
            size={15}
            className="transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </a>
      </div>
    </section>
  );
}
