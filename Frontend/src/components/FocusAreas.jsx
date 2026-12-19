import { useRef } from "react";
import { Link } from "react-router-dom";
import { Layers } from "lucide-react";
import agricultureImg from "../../assets/focus-agriculture.jpg";
import environmentImg from "../../assets/focus-environment.jpg";
import empowermentImg from "../../assets/focus-empowerment.jpg";
import educationImg from "../../assets/focus-education.jpg";
import healthcareImg from "../../assets/focus-healthcare.jpg";
import { SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, handleSpotlightMove } from "../utils/motion";
import { useHomeGsapSection } from "../utils/gsapHome";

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
  const sectionRef = useRef(null);
  useHomeGsapSection(sectionRef);

  return (
    <section
      ref={sectionRef}
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-white px-4 py-12 sm:px-6 sm:py-18 md:py-24`}
      id="focus-title"
      aria-labelledby="focus-heading"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between md:mb-14">
          <div data-gsap="left" className="max-w-2xl">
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
            data-gsap="right"
          >
            Five connected priorities, shaped around community needs for a sustainable and inclusive future.
          </p>
        </div>

        {/* Clean Soft-Rounded Bento Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6" data-gsap-group>
          {focusAreas.map(({ id, firstLine, secondLine, image, position }, index) => {
            const isLarge = index === 0;

            return (
              <div
                key={id}
                data-gsap-item
                className={isLarge ? "col-span-2 sm:col-span-2 lg:col-span-2" : ""}
              >
                <Link
                  to={`/activities/${id}`}
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full min-h-[195px] cursor-pointer flex-col justify-end overflow-hidden rounded-lg border border-[#e2e8f0] bg-white p-1.5 shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-all duration-500 sm:p-2.5 md:min-h-[285px] md:hover:-translate-y-1 md:hover:border-[#8f7239]/55 md:hover:shadow-[0_24px_48px_rgba(15,23,42,0.14)] ${
                    isLarge ? "min-h-[195px] md:min-h-[315px]" : ""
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
                <div className="pointer-events-none absolute inset-2 z-10 rounded-md border border-white/55 opacity-0 transition-all duration-500 group-hover:opacity-100 sm:inset-3"></div>

                {/* Compact Slim Frosted Caption Strip at Very Bottom of Image */}
                <div className="relative z-20 mt-auto flex items-center justify-between gap-2 rounded-md border border-white/80 bg-white/90 px-2.5 py-1.5 shadow-[0_6px_16px_rgba(15,23,42,0.10)] backdrop-blur-md transition-colors duration-300 group-hover:bg-white sm:px-4 sm:py-2.5">
                  <h3
                    className={`font-bold leading-[1.18] text-[#0f172a] ${
                      isLarge ? "text-[11.5px] sm:text-lg lg:text-[1.3rem]" : "text-[10.5px] sm:text-sm lg:text-[1.02rem]"
                    }`}
                  >
                    {firstLine}{" "}
                    <span className="text-[#8f7239]">
                      {secondLine}
                    </span>
                  </h3>

                  <span className="shrink-0 text-xs leading-none text-[#0f172a] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:text-base">
                    ↗
                  </span>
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
