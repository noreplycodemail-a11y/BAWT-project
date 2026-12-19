import { Link } from "react-router-dom";
import { Layers } from "lucide-react";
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
    <section className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-white px-4 py-12 sm:px-6 sm:py-18 md:py-24`} id="focus-title" aria-labelledby="focus-heading">
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between md:mb-14">
          <div data-reveal="left" className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-[#fafaf9] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
              <Layers size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
              <span>Our Focus Areas</span>
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#0f172a] sm:text-5xl" id="focus-heading">
              Where we create <span className="text-[#8f7239]">impact</span>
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

        {/* Clean Soft-Rounded Bento Grid */}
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
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full min-h-[180px] cursor-pointer flex-col justify-end overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#0f172a] px-4 pt-4 pb-3.5 shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-all duration-500 sm:rounded-[26px] sm:px-6 sm:pt-6 sm:pb-5 md:min-h-[275px] md:px-7 md:pt-7 md:pb-6 md:hover:-translate-y-1 md:hover:border-[#8f7239]/55 md:hover:shadow-[0_24px_48px_rgba(15,23,42,0.14)] ${
                    isLarge ? "min-h-[175px] md:min-h-[305px]" : ""
                  }`}
                  style={{ "--spotlight-color": "rgb(200 173 114 / 12%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                >
                {/* Restrained Smooth Photo Zoom (No Mirror Flip) */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    className={`h-full w-full object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/25 to-transparent" />
                </div>

                {/* Hover-Only Hairline Frame */}
                <div className="pointer-events-none absolute inset-3 z-10 rounded-xl border border-white/40 opacity-0 transition-all duration-500 group-hover:opacity-100 sm:inset-3.5 sm:rounded-[20px]"></div>

                {/* Clean Text Content */}
                <div className="relative z-20 mt-auto">
                  <h3
                    className={`font-bold leading-[1.18] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)] ${
                      isLarge ? "text-[15.5px] sm:text-4xl sm:leading-tight" : "text-[13px] sm:text-2xl sm:leading-tight"
                    }`}
                  >
                    {firstLine} <br />
                    <span className="text-[#e5d3a7]">
                      {secondLine}
                    </span>
                  </h3>

                  {/* Restrained Bottom Line Indicator */}
                  <div className="mt-2 flex items-center justify-between md:mt-3">
                    <div className="h-[2px] w-7 rounded-full bg-[#d6be8a] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-16 sm:w-10 sm:group-hover:w-20"></div>
                    <span className="pr-0.5 text-sm leading-none text-[#e5d3a7] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 sm:pr-1 sm:text-lg">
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
