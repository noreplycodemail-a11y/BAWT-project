import agricultureImg from "../../assets/focus-agriculture.jpg";
import environmentImg from "../../assets/focus-environment.jpg";
import empowermentImg from "../../assets/focus-empowerment.jpg";
import educationImg from "../../assets/focus-education.jpg";
import healthcareImg from "../../assets/focus-healthcare.jpg";
import { SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, handleSpotlightMove } from "../utils/motion";

const focusAreas = [
  {
    icon: "🌿",
    firstLine: "Agriculture &",
    secondLine: "Farmer support",
    image: agricultureImg,
    position: "object-[center_20%]",
  },
  {
    icon: "🌍",
    firstLine: "Environment &",
    secondLine: "Sustainability",
    image: environmentImg,
    position: "object-center",
  },
  {
    icon: "🤝",
    firstLine: "Women & youth",
    secondLine: "Empowerment",
    image: empowermentImg,
    position: "object-[center_20%]",
  },
  {
    icon: "🎓",
    firstLine: "Education &",
    secondLine: "Skill development",
    image: educationImg,
    position: "object-[center_20%]",
  },
  {
    icon: "🩺",
    firstLine: "Healthcare &",
    secondLine: "Social welfare",
    image: healthcareImg,
    position: "object-[center_20%]",
  },
];

export default function FocusAreas() {
  return (
    <section className={`${SECTION_SEAM_CLASS} overflow-hidden border-t border-[#d8e6da] bg-[#eef5ef] px-5 py-16 md:py-24`} aria-labelledby="focus-title">
      {/* Background Accents */}
      <div className="animate-[orb-drift_20s_ease-in-out_infinite_reverse] pointer-events-none absolute top-14 right-0 h-96 w-96 rounded-full bg-[#f2cf45]/14 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-16">
          <div data-reveal="left" className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-px w-8 bg-[#f2cf45]" data-reveal="line"></span> Our focus areas
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl" id="focus-title">
              Where we create <span className="text-[#176f4e]">impact</span>
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed text-[#596a60] md:text-base"
            data-reveal="right"
            style={{ transitionDelay: "90ms" }}
          >
            Five connected priorities, shaped around community needs for a sustainable and inclusive future.
          </p>
        </div>

        {/* Modern Interactive Bento Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {focusAreas.map(({ icon, firstLine, secondLine, image, position }, index) => {
            const isLarge = index === 0;

            return (
              <div
                key={firstLine}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 75}ms` }}
                className={isLarge ? "col-span-2 sm:col-span-2 lg:col-span-2" : ""}
              >
                <article
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full min-h-[165px] flex-col justify-between overflow-hidden rounded-md border border-[#176f4e]/30 bg-[#073f2b] p-4 shadow-sm transition-shadow duration-500 md:min-h-[270px] md:p-6 md:hover:shadow-[0_24px_48px_rgb(7,63,43,0.18)] ${
                    isLarge ? "md:min-h-[300px]" : ""
                  }`}
                  style={{ "--spotlight-color": "rgb(242 207 69 / 18%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                >
                {/* 3D Flipping Background Image Stage (Outer card stays steady while inner image flips cleanly) */}
                <div className="perspective-[1400px] pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                  <div className="transform-3d relative h-full w-full transition-transform duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-y-180 group-focus-within:rotate-y-180">
                    {/* Front Face: Dark Rich Emerald Default State */}
                    <div className="backface-hidden absolute inset-0 overflow-hidden">
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full object-cover ${position}`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#031f15]/95 via-[#052e20]/88 to-[#063827]/78"></div>
                    </div>

                    {/* Back Face (Flips 180deg into view on hover): Crystal-clear Full-Color Photo */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden">
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full object-cover ${position} brightness-105 contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/65 via-black/20 to-transparent"></div>
                    </div>
                  </div>
                </div>

                {/* Architectural Inner Gold Border */}
                <div className="pointer-events-none absolute inset-3.5 z-10 rounded border border-[#f2cf45]/45 transition-colors duration-500 group-hover:border-[#f2cf45]/95"></div>

                {/* Icon */}
                <div className="relative z-20 mb-3 md:mb-8">
                  <span className="inline-grid h-10 w-10 place-items-center rounded-md border border-[#f2cf45]/30 bg-[#176f4e] text-lg text-[#f2cf45] shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-14 md:w-14 md:text-2xl md:group-hover:scale-105 md:group-hover:border-[#f2cf45]/70 md:group-hover:bg-[#0b4b33]">
                    {icon}
                  </span>
                </div>

                {/* Text Content */}
                <div className="relative z-20 mt-auto">
                  <h3
                    className={`font-bold leading-snug text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] transition-colors duration-300 ${
                      isLarge ? "text-lg sm:text-4xl" : "text-sm sm:text-2xl"
                    }`}
                  >
                    {firstLine} <br />
                    <span className="text-[#f2cf45] transition-colors duration-300">
                      {secondLine}
                    </span>
                  </h3>

                  {/* Bottom line indicator */}
                  <div className="mt-5 flex items-center justify-between">
                    <div className="h-1 w-10 rounded-full bg-[#f2cf45] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20"></div>
                    <span className="pr-1 text-lg text-[#f2cf45]/85 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-[#f2cf45]">
                      ↗
                    </span>
                  </div>
                </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
