import { handleSpotlightMove, resetSpotlightTilt } from "../utils/motion";

const focusAreas = [
  ["🌿", "Agriculture &", "Farmer support"],
  ["🌍", "Environment &", "Sustainability"],
  ["🤝", "Women & youth", "Empowerment"],
  ["🎓", "Education &", "Skill development"],
  ["🩺", "Healthcare &", "Social welfare"],
];

export default function FocusAreas() {
  return (
    <section className="section-seam relative overflow-hidden border-t border-[#d8e6da] bg-[#eef5ef] px-5 py-16 md:py-24" aria-labelledby="focus-title">
      {/* Background Accents */}
      <div className="ambient-orb-slow pointer-events-none absolute top-14 right-0 h-96 w-96 rounded-full bg-[#f2cf45]/14 blur-3xl"></div>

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
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {focusAreas.map(([icon, firstLine, secondLine], index) => {
            const isLarge = index === 0;

            return (
              <article
                key={firstLine}
                className={`spotlight-card tilt-card group relative flex min-h-[145px] flex-col justify-between overflow-hidden rounded-md border border-[#e3ece5] bg-white p-3 shadow-sm md:min-h-[260px] md:p-6 md:hover:-translate-y-2 md:hover:shadow-[0_24px_48px_rgb(7,63,43,0.14)] ${
                  isLarge ? "col-span-2 sm:col-span-2 lg:col-span-2 md:min-h-[300px]" : ""
                }`}
                data-reveal="scale"
                style={{
                  transitionDelay: `${index * 75}ms`,
                  "--spotlight-color": "rgb(242 207 69 / 22%)",
                }}
                onPointerMove={(e) => handleSpotlightMove(e, 4)}
                onPointerLeave={resetSpotlightTilt}
              >
                {/* Smooth Dark Green Expandable Background */}
                <div className="absolute inset-0 origin-bottom scale-y-0 bg-[#073f2b] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100"></div>

                {/* Oscar-Style Inner Gold Architectural Border */}
                <div className="oscar-frame-border"></div>

                {/* Subtle Yellow Glow */}
                <div className="absolute -right-10 -bottom-10 h-32 w-32 scale-0 rounded-full bg-[#f2cf45]/25 blur-2xl transition-transform duration-700 group-hover:scale-150"></div>

                {/* Icon */}
                <div className="relative z-10 mb-3 md:mb-8">
                  <span className="inline-grid h-10 w-10 place-items-center rounded-md bg-[#f1f7f2] text-lg shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-16 md:w-16 md:text-3xl md:group-hover:scale-110 md:group-hover:-rotate-6 md:group-hover:bg-[#176f4e] md:group-hover:text-[#f2cf45]">
                    {icon}
                  </span>
                </div>

                {/* Text Content */}
                <div className="relative z-10 mt-auto">
                  <h3
                    className={`font-bold leading-snug text-[#12392d] transition-colors duration-300 group-hover:text-white ${
                      isLarge ? "text-lg sm:text-4xl" : "text-sm sm:text-2xl"
                    }`}
                  >
                    {firstLine} <br />
                    <span className="text-[#176f4e] transition-colors duration-300 group-hover:text-[#f2cf45]">
                      {secondLine}
                    </span>
                  </h3>

                  {/* Bottom line indicator */}
                  <div className="mt-6 flex items-center justify-between">
                    <div className="h-1 w-8 rounded-full bg-[#f2cf45] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20"></div>
                    <span className="-translate-x-2 pr-2 text-xl text-[#f2cf45] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                      ↗
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
