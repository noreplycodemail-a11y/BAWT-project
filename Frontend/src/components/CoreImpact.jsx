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
  return (
    <section
      className="border-y border-[#dfe9e1] bg-[#f7faf6] px-5 py-16 md:py-24"
      id="core-impact"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 grid gap-5 md:grid-cols-[1.05fr_.95fr] md:items-end lg:mb-12">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]"></span>
              Our purpose
            </p>
            <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-4xl lg:text-5xl">
              Brothers &amp; Associates{" "}
              <span className="text-[#176f4e]">Welfare Trust</span>
            </h2>
          </div>
          <p
            className="max-w-2xl text-base leading-relaxed text-[#596a60] md:justify-self-end md:text-lg"
            data-reveal
          >
            Our Welfare Trust believes in the power of collaboration, where people,
            communities, and organizations work together to achieve shared goals,
            empower lives, and create a sustainable future for all.
          </p>
        </div>

        <div
          className="rounded-[1.75rem] border border-[#cfe2d2] bg-[#e5f1e6] p-5 sm:p-7 lg:rounded-[2rem] lg:p-10"
          data-reveal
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

          <ul className="grid gap-3 md:grid-cols-2 md:gap-4">
            {impactAreas.map((area, index) => (
              <li
                className="flex items-start gap-3 rounded-xl border border-white/80 bg-white/80 p-4 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-[#9fc5a8] hover:shadow-md sm:p-5"
                key={area}
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f2cf45]/35 text-xs font-bold text-[#176f4e]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="pt-1 text-sm leading-relaxed text-[#344a3d]">
                  {area}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
