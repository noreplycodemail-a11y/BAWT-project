import { useEffect, useRef, useState } from "react";
import { SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, TILT_CARD_CLASS, handleSpotlightMove, resetSpotlightTilt } from "../utils/motion";

const impactAreas = [
  "Advancing environmental protection through large-scale plantation, green landscaping, and nature-based solutions for carbon emission reduction.",
  "Providing comprehensive capacity-building initiatives and technical support to optimize productivity in farming, horticulture, fisheries, and animal husbandry.",
  "Fostering sustainable economic growth by providing rural youth with market-driven training and structured career guidance.",
  "Advancing the health and vital well-being of women and children through interactive educational workshops.",
  "Driving revenue growth for women-led enterprises, FPOs, and SHGs through strategic digital marketing solutions.",
  "Cultivating holistic youth development by promoting artistic expression, cultural heritage, and athletic excellence among rural youth.",
  "Delivering professional-grade workshops, training, and strategic advisory services.",
  "Scaling geographic reach and community impact through synergistic inter-organizational collaborations.",
];

export default function CoreImpact() {
  const [showAll, setShowAll] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (!showAll || !listRef.current) return;
    listRef.current.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add("is-visible");
    });
  }, [showAll]);

  return (
    <section
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 border-t border-[#dce8de] bg-[#f2f7f3] px-5 py-16 md:py-24`}
      id="core-impact"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 grid gap-3 md:mb-9 md:grid-cols-[1.05fr_.95fr] md:items-end lg:mb-12">
          <div data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]" data-reveal="line"></span>
              Our purpose
            </p>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-4xl lg:text-5xl">
              Brothers &amp; Associates{" "}
              <span className="text-[#176f4e]">Welfare Trust</span>
            </h2>
          </div>
          <p
            className="max-w-2xl text-base leading-relaxed text-[#596a60] md:justify-self-end md:text-lg"
            data-reveal="right"
            style={{ transitionDelay: "90ms" }}
          >
            Our Welfare Trust believes in the power of collaboration, where people,
            communities, and organizations work together to achieve shared goals,
            empower lives, and create a sustainable future for all.
          </p>
        </div>

        <div
          className="relative overflow-hidden rounded-lg border border-[#cfe2d2] bg-[#e5f1e6] p-5 sm:p-7 lg:p-10"
          data-reveal="scale"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
                People · Planet · Opportunity
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-[#12392d] sm:text-3xl">
                Core areas of impact
              </h3>
            </div>
            <p className="text-sm font-medium text-[#596a60]">
              Eight priorities. One shared purpose.
            </p>
          </div>

          <ul ref={listRef} className="grid gap-2 md:grid-cols-2 md:gap-4">
            {impactAreas.map((area, index) => (
              <li
                key={area}
                data-reveal={index % 2 === 0 ? "left" : "right"}
                style={{
                  transitionDelay: `${Math.floor(index / 2) * 90 + (index % 2) * 50}ms`,
                }}
                className={index >= 4 && !showAll ? "hidden md:block" : "block"}
              >
                <div
                  className={`${SPOTLIGHT_CARD_CLASS} ${TILT_CARD_CLASS} group flex h-full items-start gap-2 rounded-md border border-white/80 bg-white/85 p-3 shadow-sm md:gap-3 md:p-5 md:hover:-translate-y-1 md:hover:border-[#9fc5a8] md:hover:bg-white md:hover:shadow-[0_14px_30px_rgb(23,111,78,0.09)]`}
                  style={{ "--spotlight-color": "rgb(23 111 78 / 11%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e, 2.5)}
                  onPointerLeave={resetSpotlightTilt}
                >
                  <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f2cf45]/40 text-xs font-bold text-[#176f4e] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[#073f2b] group-hover:text-[#f2cf45]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="relative z-10 line-clamp-2 pt-1 text-xs leading-relaxed text-[#344a3d] transition-colors duration-300 group-hover:text-[#12392d] md:line-clamp-none md:text-sm">
                    {area}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-4 w-full rounded-full border border-[#176f4e]/25 py-3 text-xs font-bold text-[#176f4e] transition-colors hover:bg-[#176f4e] hover:text-white md:hidden"
            onClick={() => setShowAll((current) => !current)}
            aria-expanded={showAll}
          >
            {showAll ? "Show less" : "View all priorities"}
          </button>
        </div>
      </div>
    </section>
  );
}
