import { useEffect, useRef, useState } from "react";
import { SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, TILT_CARD_CLASS, handleSpotlightMove, resetSpotlightTilt } from "../utils/motion";

const impactAreas = [
  "Large-scale plantation, green landscaping, and carbon reduction.",
  "Technical training across farming, horticulture, fisheries, and livestock.",
  "Market-driven skills and structured career guidance for rural youth.",
  "Interactive health and wellness workshops for women and children.",
  "Digital marketing growth for women-led enterprises, FPOs, and SHGs.",
  "Holistic youth growth through arts, heritage, and athletics.",
  "Professional training workshops and strategic community advisory.",
  "Cross-sector partnerships to scale grassroots community reach.",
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
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 border-t-2 border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}
      id="core-impact"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 grid gap-3 md:mb-9 md:grid-cols-[1.05fr_.95fr] md:items-end lg:mb-12">
          <div data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#ca8a04]">
              <span className="h-0.5 w-7 bg-[#ca8a04]" data-reveal="line"></span>
              Our purpose
            </p>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
              Brothers &amp; Associates{" "}
              <span className="text-[#ca8a04]">Welfare Trust</span>
            </h2>
          </div>
          <p
            className="max-w-md text-base leading-relaxed text-[#475569] md:justify-self-end md:text-lg"
            data-reveal="right"
            style={{ transitionDelay: "90ms" }}
          >
            Eight focused priorities turning shared purpose into lasting grassroots action.
          </p>
        </div>

        <div
          className="relative overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-5 shadow-xs sm:p-7 lg:p-10"
          data-reveal="scale"
        >
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between lg:mb-8">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-[#ca8a04]">
                People · Planet · Opportunity
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
                Core areas of impact
              </h3>
            </div>
            <p className="text-sm font-medium text-[#475569]">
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
                  className={`${SPOTLIGHT_CARD_CLASS} ${TILT_CARD_CLASS} group flex h-full items-start gap-2 rounded-md border border-white/80 bg-white/85 p-3 shadow-sm md:gap-3 md:p-5 md:hover:-translate-y-1 md:hover:border-[#94a3b8] md:hover:bg-white md:hover:shadow-[0_14px_30px_rgb(242,207,69,0.12)]`}
                  style={{ "--spotlight-color": "rgb(242 207 69 / 12%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e, 2.5)}
                  onPointerLeave={resetSpotlightTilt}
                >
                  <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eef2f7] text-xs font-bold text-[#ca8a04] transition-all duration-300 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-gradient-to-br group-hover:from-[#f2cf45] group-hover:to-[#0073e5] group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="relative z-10 line-clamp-2 pt-1 text-xs leading-relaxed text-[#334155] transition-colors duration-300 group-hover:text-[#0f172a] md:line-clamp-none md:text-sm">
                    {area}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-4 w-full rounded-full border border-[#ca8a04]/30 py-3 text-xs font-bold text-[#ca8a04] transition-colors hover:bg-[#f2cf45] hover:text-[#0b1324] md:hidden"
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
