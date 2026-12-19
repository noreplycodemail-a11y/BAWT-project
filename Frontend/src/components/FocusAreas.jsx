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
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full min-h-[185px] cursor-pointer flex-col justify-end overflow-hidden rounded-lg border border-[#e2e8f0] bg-white p-2.5 shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-all duration-500 sm:p-3.5 md:min-h-[280px] md:hover:-translate-y-1 md:hover:border-[#8f7239]/55 md:hover:shadow-[0_24px_48px_rgba(15,23,42,0.14)] ${
                    isLarge ? "min-h-[185px] md:min-h-[310px]" : ""
                  }`}
                  style={{ "--spotlight-color": "rgb(143 114 57 / 10%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                >
                {/* Full-Bright 3D Flip Photo Layer (Zero Darkness Overlay) */}
                <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden [perspective:1200px]" aria-hidden="true">
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotateY(0deg)] group-hover:[transform:rotateY(180deg)]">
                    <img
                      src={image}
                      alt=""
                      loading="lazy"
                      className={`h-full w-full object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                  </div>
                </div>

                {/* Hover-Only Hairline Frame */}
                <div className="pointer-events-none absolute inset-2.5 z-10 rounded-md border border-white/55 opacity-0 transition-all duration-500 group-hover:opacity-100 sm:inset-3"></div>

                {/* Crisp Frosted Light Caption Strip at Bottom of Image */}
                <div className="relative z-20 mt-auto rounded-md border border-white/80 bg-white/92 px-3 py-2 shadow-[0_8px_20px_rgba(15,23,42,0.10)] backdrop-blur-md transition-colors duration-300 group-hover:bg-white sm:px-4 sm:py-2.5">
                  <h3
                    className={`font-bold leading-[1.16] text-[#0f172a] ${
                      isLarge ? "text-[14px] sm:text-2xl lg:text-[1.65rem]" : "text-[12px] sm:text-lg lg:text-[1.15rem]"
                    }`}
                  >
                    {firstLine}{" "}
                    <span className="text-[#8f7239]">
                      {secondLine}
                    </span>
                  </h3>

                  {/* Restrained Bottom Line Indicator */}
                  <div className="mt-1.5 flex items-center justify-between md:mt-2">
                    <div className="h-[2px] w-7 rounded-full bg-[#8f7239] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-16 sm:w-10 sm:group-hover:w-20"></div>
                    <span className="pr-0.5 text-sm leading-none text-[#0f172a] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5 sm:pr-1 sm:text-base">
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
