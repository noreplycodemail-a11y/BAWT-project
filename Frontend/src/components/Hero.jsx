import { useEffect, useState } from "react";
import image1 from "../../assets/image-1.jpeg";
import image3 from "../../assets/image-3.jpeg";
import image5 from "../../assets/image-5.jpeg";
import image6 from "../../assets/image-6.jpeg";
import { BTN_SHIMMER_CLASS } from "../utils/motion";

const heroSlides = [
  {
    src: image1,
    alt: "Community program participants receiving recognition",
  },
  {
    src: image3,
    alt: "Community members and trainers at a capacity-building event",
  },
  // {
  //   src: image5,
  //   alt: "Community members taking part in a skills workshop",
  // },
  // {
  //   src: image6,
  //   alt: "Experts leading a community training session",
  // },
];

const pillars = [
  {
    title: "Green Future",
    subtitle: "Our Commitment",
    href: "#commitments",
    icon: (
      <svg className="h-4 w-4 text-[#176f4e] sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
      </svg>
    ),
  },
  {
    title: "Stronger Communities",
    subtitle: "Our Mission",
    href: "#about",
    icon: (
      <svg className="h-4 w-4 text-[#176f4e] sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z" />
      </svg>
    ),
  },
  {
    title: "Inclusive Growth",
    subtitle: "Our Vision",
    href: "#core-impact",
    icon: (
      <svg className="h-4 w-4 text-[#176f4e] sm:h-6 sm:w-6" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 6.5 18 10l-4.5 4.5-2-2-3.5 3.5-3.5-3.5L9.5 7.5a3.5 3.5 0 0 1 5-1Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m8 16 2 2m3-3 2 2m3-3 1.5 1.5M4.5 12.5 3 11l3-3 2 2" />
      </svg>
    ),
  },
  {
    title: "A Healthier Society",
    subtitle: "Our Goal",
    href: "#focus-title",
    icon: (
      <svg className="h-4 w-4 text-[#176f4e] sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21.35 10.55 20.03C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35Z" />
      </svg>
    ),
  },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeSlide]);

  const showPreviousSlide = () => {
    setActiveSlide((current) => (current - 1 + heroSlides.length) % heroSlides.length);
  };

  const showNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  return (
    <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-[#fcfdfb] via-[#f2f7f3] to-[#e6f1e8] px-4 pt-5 pb-5 sm:px-5 md:min-h-[calc(100svh-80px)] md:pt-3.5 md:pb-4">
      {/* Shared Organic Clip Path Definition */}
      <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="hero-organic-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0.50,0.015 L 0.955,0.015 Q 0.992,0.015 0.992,0.06 L 0.992,0.935 Q 0.992,0.985 0.95,0.985 L 0.25,0.985 Q 0.14,0.985 0.105,0.89 C 0.055,0.72 0.025,0.54 0.055,0.32 C 0.085,0.125 0.25,0.015 0.50,0.015 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* =========================================
          DECORATIVE LAYERED BACKDROP
          ========================================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft Ambient Glows */}
        <div className="animate-[orb-drift_14s_ease-in-out_infinite] absolute -left-24 top-8 h-64 w-64 rounded-full bg-[#176f4e]/8 blur-3xl"></div>
        <div className="animate-[orb-drift_20s_ease-in-out_infinite_reverse] absolute left-1/3 top-1/4 h-56 w-56 rounded-full bg-[#ecc244]/10 blur-3xl"></div>

        {/* Left Edge Decorative Leaf Peek */}
        <svg className="absolute -left-2 top-36 hidden h-20 w-10 text-[#3c8d4e]/85 xl:block" viewBox="0 0 40 90" fill="currentColor">
          <path d="M0,12 C22,16 32,32 14,50 C8,56 2,48 0,40 Z" />
          <path d="M0,48 C18,52 26,64 12,78 C6,84 2,78 0,72 Z" opacity="0.7" />
        </svg>

        {/* Subtle Dot Matrix (Top Center) */}
        <div className="absolute left-[47.5%] top-6 hidden grid-cols-5 gap-2 opacity-25 lg:grid">
          {Array.from({ length: 15 }).map((_, idx) => (
            <span key={idx} className="h-1.5 w-1.5 rounded-full bg-[#0b4b33]" />
          ))}
        </div>

        {/* Right Sweeping Dark Emerald Wave behind Organic Frame */}
        <svg
          className="absolute right-0 top-0 hidden h-[88%] w-[45%] text-[#0b4b33] lg:block"
          viewBox="0 0 600 680"
          preserveAspectRatio="none"
        >
          <path
            d="M340,0 C250,30 175,90 125,180 C65,290 60,440 120,560 C160,640 215,670 260,680 L600,680 L600,0 Z"
            fill="currentColor"
          />
          <path
            d="M420,0 C330,45 260,115 215,215 C160,335 160,470 220,585 C255,650 300,675 340,680 L600,680 L600,0 Z"
            fill="#115b3e"
            opacity="0.55"
          />
        </svg>

        {/* Right Edge Subtle Leaves */}
        <svg className="absolute -right-2 top-24 hidden h-24 w-12 text-[#6ec274]/45 lg:block" viewBox="0 0 50 100" fill="currentColor">
          <path d="M50,15 C24,20 14,36 34,54 C42,60 48,50 50,42 Z" />
          <path d="M50,55 C28,60 20,74 36,88 C44,94 48,86 50,78 Z" />
        </svg>

        {/* Subtle Botanical & Heritage Silhouette along Bottom */}
        <svg
          className="absolute inset-x-0 bottom-10 h-32 w-full text-[#0b4b33]/[0.07]"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          {/* Trees & Heritage Domes Silhouette */}
          <path
            fill="currentColor"
            d="M0,160 L0,118 Q70,85 130,118 T270,114 T410,108 Q440,86 458,86 Q476,86 506,108 L545,108 L555,78 L565,108 L595,108 Q618,62 638,62 Q658,62 680,108 L712,108 L720,82 L728,108 T890,112 T1080,106 T1280,112 L1440,106 L1440,160 Z"
          />
        </svg>

        {/* Bottom Dark Green Curved Band behind Floating Pillar Bar */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-[#08412b] sm:h-16">
          <svg
            className="absolute -top-7 inset-x-0 h-8 w-full text-[#08412b]"
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
          >
            <path
              fill="currentColor"
              d="M0,34 C340,2 720,46 1120,16 C1280,4 1380,12 1440,20 L1440,48 L0,48 Z"
            />
          </svg>
        </div>
      </div>

      {/* =========================================
          MAIN HERO GRID (Fits cleanly in 100svh)
          ========================================= */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl">
        <div className="grid items-center gap-6 lg:grid-cols-[.94fr_1.06fr] lg:gap-10">
          {/* LEFT COPY */}
          <div className="py-1">
            {/* Eyebrow Pill */}
            <div
              className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#176f4e]/25 bg-white/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-[#0f2e24] shadow-2xs sm:mb-3.5 sm:px-3.5 sm:text-xs animate-[hero-mask-up_620ms_40ms_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              <svg className="h-3 w-3 text-[#176f4e] sm:h-3.5 sm:w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2.25-13 3.25S2 11.5 2 13.5s1.75 3.75 1.75 3.75C7 8 17 8 17 8Z" />
              </svg>
              <span>Inspire · Transform · Empower</span>
            </div>

            {/* 4-Line Editorial Headline */}
            <h1
              className="text-[2rem] font-extrabold leading-[1.06] tracking-tight text-[#0c2c20] sm:text-4xl sm:leading-[1.03] lg:text-[2.75rem] xl:text-[3.35rem] animate-[hero-mask-up_760ms_120ms_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              Catalyzing
              <br />
              sustainable change,
              <br />
              <span className="bg-[length:200%_auto] animate-[gradient-flow_6s_ease-in-out_infinite] bg-gradient-to-r from-[#176f4e] via-[#1b875e] to-[#2e9957] bg-clip-text italic text-transparent">
                empowering
              </span>
              <br />
              <span className="relative inline-block pb-2">
                communities.
                {/* Animated Golden Hand-Drawn Brush Underline */}
                <svg
                  className="pointer-events-none absolute -bottom-0.5 left-0 h-3 w-full"
                  viewBox="0 0 340 18"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 12.5C82 4.5 215 3.5 336 10.5"
                    stroke="#ecc244"
                    strokeWidth="6"
                    strokeLinecap="round"
                    className="[stroke-dasharray:420] [stroke-dashoffset:420] animate-[brush-draw_1000ms_480ms_cubic-bezier(0.22,1,0.36,1)_forwards]"
                  />
                </svg>
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="mt-3.5 max-w-md text-sm leading-relaxed text-[#4f6257] md:text-[15.5px] animate-[hero-mask-up_700ms_220ms_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              Together for a greener, healthier and more inclusive tomorrow. Creating meaningful impact through community-driven initiatives.
            </p>

            {/* CTA Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-4 animate-[hero-mask-up_700ms_320ms_cubic-bezier(0.22,1,0.36,1)_both]">
              <a
                href="#core-impact"
                className={`${BTN_SHIMMER_CLASS} group inline-flex items-center gap-2 rounded-full bg-[#0b3b29] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_12px_28px_rgb(11,59,41,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#13543b] hover:shadow-[0_16px_34px_rgb(11,59,41,0.3)] sm:gap-2.5 sm:px-6 sm:py-3 sm:text-sm`}
              >
                Discover Our Work
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>

              <a
                href="#impact"
                className="group inline-flex items-center gap-2 text-xs font-semibold text-[#0c2c20] transition-colors hover:text-[#176f4e] sm:gap-2.5 sm:text-sm"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full border-[1.5px] border-[#0b3b29]/40 bg-white/85 text-[#0b3b29] shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#176f4e] group-hover:bg-[#176f4e] group-hover:text-white sm:h-9 sm:w-9">
                  <svg className="ml-0.5 h-3 w-3 sm:h-3.5 sm:w-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
                <span>Watch Our Impact</span>
              </a>
            </div>
          </div>

          {/* RIGHT ORGANIC ARCHED PHOTO FRAME + FLOATING STAT CARD */}
          <div
            className="relative mx-auto w-full max-w-[560px] pb-3 sm:pb-4 lg:max-w-none lg:pb-0 animate-[hero-enter-right_820ms_140ms_cubic-bezier(0.22,1,0.36,1)_both]"
            role="region"
            aria-roledescription="carousel"
            aria-label="Community activities"
          >
            {/* Decorative Emerging Leaves (Bottom-Left of Photo) */}
            <svg
              className="animate-[gentle-float_5.2s_ease-in-out_infinite] pointer-events-none absolute -left-6 bottom-20 z-10 hidden h-24 w-20 sm:block"
              viewBox="0 0 120 140"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M72 130 C52 96 28 70 10 38 C42 42 74 68 88 124 Z"
                fill="#1f6f46"
              />
              <path
                d="M84 128 C78 86 68 48 54 12 C82 32 104 68 98 126 Z"
                fill="#359457"
              />
              <path
                d="M66 132 C42 110 18 96 2 84 C26 78 52 88 74 124 Z"
                fill="#4fb36b"
              />
            </svg>

            {/* Organic Photo Frame with Exact Architectural Clip + White Border */}
            <div className="group/slider relative aspect-[4/2.85] max-h-[380px] w-full drop-shadow-[0_22px_50px_rgb(7,59,39,0.22)] sm:aspect-[4/2.7] xl:max-h-[430px]">
              <div
                className="relative h-full w-full overflow-hidden bg-[#0b4b33]"
                style={{ clipPath: "url(#hero-organic-clip)" }}
              >
                {heroSlides.map((slide, index) => {
                  const isActive = activeSlide === index;
                  return (
                    <div
                      key={slide.src}
                      className={`absolute inset-0 transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${
                        isActive ? "z-10 opacity-100" : "z-0 opacity-0"
                      }`}
                      aria-hidden={!isActive}
                    >
                      <img
                        className={`h-full w-full object-cover object-top transition-transform duration-[6000ms] ease-out motion-reduce:transition-none ${
                          isActive ? "scale-[1.05]" : "scale-100"
                        }`}
                        src={slide.src}
                        alt={slide.alt}
                      />
                    </div>
                  );
                })}

                {/* Subtle Bottom Scrim for Controls */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#073b27]/40 via-transparent to-transparent"></div>

                {/* Hover-Only Prev/Next Arrows */}
                <button
                  className="absolute left-6 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-base font-bold text-[#0c2c20] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white group-hover/slider:opacity-100"
                  type="button"
                  aria-label="Previous photo"
                  onClick={showPreviousSlide}
                >
                  ‹
                </button>
                <button
                  className="absolute right-4 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-base font-bold text-[#0c2c20] opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:bg-white group-hover/slider:opacity-100"
                  type="button"
                  aria-label="Next photo"
                  onClick={showNextSlide}
                >
                  ›
                </button>

                {/* Slide Progress Dots */}
                <div className="absolute bottom-3.5 right-6 z-20 flex items-center gap-1.5" aria-label="Choose a photo">
                  {heroSlides.map((slide, index) => {
                    const isActive = activeSlide === index;
                    return (
                      <button
                        key={slide.src}
                        className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                          isActive ? "w-7 bg-white/40" : "w-1.5 bg-white/75 hover:bg-white"
                        }`}
                        type="button"
                        aria-label={`Show photo ${index + 1}`}
                        aria-pressed={isActive}
                        onClick={() => setActiveSlide(index)}
                      >
                        {isActive && (
                          <span
                            key={`progress-${activeSlide}`}
                            className="origin-left animate-[slide-progress_5000ms_linear_forwards] absolute inset-0 rounded-full bg-[#ecc244]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Crisp White Organic Outline Frame matching the SVG Clip */}
              <svg
                className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 50,1.5 L 95.5,1.5 Q 99.2,1.5 99.2,6 L 99.2,93.5 Q 99.2,98.5 95,98.5 L 25,98.5 Q 14,98.5 10.5,89 C 5.5,72 2.5,54 5.5,32 C 8.5,12.5 25,1.5 50,1.5 Z"
                  stroke="#ffffff"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                  style={{ strokeWidth: "5px" }}
                />
              </svg>
            </div>

            {/* Floating Stat Card (Reg. 136/2023 Registered Trust) */}
            <div
              className="animate-[gentle-float_5.2s_ease-in-out_infinite] absolute bottom-0 left-1 z-30 flex items-center gap-2 rounded-xl border border-white bg-[#fbfbf8]/96 px-2.5 py-1.5 shadow-[0_14px_34px_rgb(7,59,39,0.16)] backdrop-blur-sm sm:-left-8 sm:bottom-3 sm:gap-3 sm:rounded-2xl sm:px-5 sm:py-3.5 sm:shadow-[0_18px_42px_rgb(7,59,39,0.16)]"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e7f3ea] text-[#176f4e] sm:h-11 sm:w-11 sm:rounded-xl">
                <svg className="h-4 w-4 sm:h-6 sm:w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3Zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3Zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5Zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5Z" />
                </svg>
              </span>
              <div>
                <p className="text-xs font-extrabold leading-none tracking-tight text-[#0c2c20] tabular-nums sm:text-xl">
                  Reg. 136/2023
                </p>
                <p className="mt-0.5 text-[9.5px] font-medium leading-tight text-[#4f6257] sm:mt-1 sm:text-[11px]">
                  Registered Trust
                  <br />
                  NGO Darpan Verified
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          BOTTOM FLOATING 4-PILLAR BAR (Always Visible Above Fold)
          ========================================= */}
      <div className="relative z-20 mx-auto mt-3 w-full max-w-7xl md:mt-4">
        <div
          className="grid grid-cols-2 divide-x divide-y divide-[#e6eee8] overflow-hidden rounded-xl border border-[#e3ece5] bg-white shadow-[0_18px_46px_rgb(7,59,39,0.14)] sm:rounded-2xl lg:grid-cols-4 lg:divide-y-0 animate-[hero-mask-up_700ms_400ms_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          {pillars.map((pillar) => (
            <a
              key={pillar.title}
              href={pillar.href}
              className="group flex items-center gap-2 px-3 py-2.5 transition-colors duration-300 hover:bg-[#f4f9f5] sm:gap-3 sm:px-5 sm:py-3.5"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#edf6ef] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:h-10 sm:w-10 sm:rounded-xl">
                {pillar.icon}
              </span>
              <div className="min-w-0">
                <p className="text-[11.5px] font-bold leading-snug text-[#0c2c20] transition-colors group-hover:text-[#176f4e] sm:text-sm">
                  {pillar.title}
                </p>
                <p className="text-[10px] font-medium leading-tight text-[#5f7267] sm:text-[11px]">{pillar.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
