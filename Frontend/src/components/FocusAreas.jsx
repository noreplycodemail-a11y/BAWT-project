import { Link } from "react-router-dom";
import agricultureImg from "../../assets/focus-agriculture.jpg";
import environmentImg from "../../assets/focus-environment.jpg";
import empowermentImg from "../../assets/focus-empowerment.jpg";
import educationImg from "../../assets/focus-education.jpg";
import healthcareImg from "../../assets/focus-healthcare.jpg";
import { SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, handleSpotlightMove } from "../utils/motion";

const focusAreas = [
  {
    id: "agriculture",
    firstLine: "Agriculture &",
    secondLine: "Farmer support",
    image: agricultureImg,
    position: "object-[center_20%]",
  },
  {
    id: "environment",
    firstLine: "Environment &",
    secondLine: "Sustainability",
    image: environmentImg,
    position: "object-center",
  },
  {
    id: "empowerment",
    firstLine: "Women & youth",
    secondLine: "Empowerment",
    image: empowermentImg,
    position: "object-[center_20%]",
  },
  {
    id: "education",
    firstLine: "Education &",
    secondLine: "Skill development",
    image: educationImg,
    position: "object-[center_20%]",
  },
  {
    id: "healthcare",
    firstLine: "Healthcare &",
    secondLine: "Social welfare",
    image: healthcareImg,
    position: "object-[center_20%]",
  },
];

export default function FocusAreas() {
  return (
    <section className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t-2 border-[#e2e8f0] bg-white px-5 py-16 md:py-24`} id="focus-title" aria-labelledby="focus-heading">
      {/* Background Accents */}
      <div className="animate-[orb-drift_20s_ease-in-out_infinite_reverse] pointer-events-none absolute top-14 right-0 h-96 w-96 rounded-full bg-[#0073e5]/6 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-16">
          <div data-reveal="left" className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#ca8a04]">
              <span className="h-px w-8 bg-[#ca8a04]" data-reveal="line"></span> Our focus areas
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl" id="focus-heading">
              Where we create <span className="text-[#ca8a04]">impact</span>
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed text-[#475569] md:text-base"
            data-reveal="right"
            style={{ transitionDelay: "90ms" }}
          >
            Five connected priorities, shaped around community needs for a sustainable and inclusive future.
          </p>
        </div>

        {/* Modern Interactive Bento Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {focusAreas.map(({ id, firstLine, secondLine, image, position }, index) => {
            const isLarge = index === 0;

            return (
              <div
                key={id}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 75}ms` }}
                className={isLarge ? "col-span-2 sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  to={`/activities/${id}`}
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full min-h-[175px] cursor-pointer flex-col justify-end overflow-hidden rounded-md border border-[#f2cf45]/35 bg-[#111c33] px-3.5 pt-4 pb-2.5 shadow-sm transition-shadow duration-500 sm:px-6 sm:pt-6 sm:pb-4 md:min-h-[270px] md:px-7 md:pt-7 md:pb-5 md:hover:shadow-[0_24px_48px_rgb(15,23,42,0.18)] ${
                    isLarge ? "min-h-[170px] md:min-h-[300px]" : ""
                  }`}
                  style={{ "--spotlight-color": "rgb(242 207 69 / 18%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                >
                {/* 3D Flipping Background Image Stage (Outer card stays steady while inner image flips cleanly) */}
                <div className="perspective-[1400px] pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                  <div className="transform-3d relative h-full w-full transition-transform duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-y-180 group-focus-within:rotate-y-180">
                    {/* Front Face: Bright Clear Photo with Bottom Readability Scrim */}
                    <div className="backface-hidden absolute inset-0 overflow-hidden">
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full object-cover ${position}`}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent"></div>
                    </div>

                    {/* Back Face (Flips 180deg into view on hover): Crystal-clear Full-Color Photo */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden">
                      <img
                        src={image}
                        alt=""
                        loading="lazy"
                        className={`h-full w-full object-cover ${position} brightness-105 contrast-[1.04] transition-transform duration-700 ease-out group-hover:scale-105`}
                      />
                      <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                    </div>
                  </div>
                </div>

                {/* Architectural Inner Accent Border */}
                <div className="pointer-events-none absolute inset-2 z-10 rounded border border-[#f2cf45]/55 transition-colors duration-500 group-hover:border-[#f2cf45] sm:inset-3.5"></div>

                {/* Text Content */}
                <div className="relative z-20 mt-auto">
                  <h3
                    className={`font-bold leading-[1.18] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] transition-colors duration-300 ${
                      isLarge ? "text-[15px] sm:text-4xl sm:leading-tight" : "text-[12.5px] sm:text-2xl sm:leading-tight"
                    }`}
                  >
                    {firstLine} <br />
                    <span className="text-[#f2cf45] transition-colors duration-300">
                      {secondLine}
                    </span>
                  </h3>

                  {/* Bottom line indicator */}
                  <div className="mt-1.5 flex items-center justify-between md:mt-3">
                    <div className="h-[3px] w-6 rounded-full bg-[#f2cf45] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-14 sm:h-1 sm:w-10 sm:group-hover:w-20"></div>
                    <span className="pr-0.5 text-sm leading-none text-[#f2cf45]/90 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 group-hover:text-[#f2cf45] sm:pr-1 sm:text-lg">
                      ↗
                    </span>
                  </div>
                </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
