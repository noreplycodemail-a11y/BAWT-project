const focusAreas = [
  ["🌿", "Agriculture &", "Farmer support"],
  ["🌍", "Environment &", "Sustainability"],
  ["🤝", "Women & youth", "Empowerment"],
  ["🎓", "Education &", "Skill development"],
  ["🩺", "Healthcare &", "Social welfare"],
];

export default function FocusAreas() {
  return (
    <section className="relative overflow-hidden bg-[#f7faf8] px-4 py-10 md:px-5 md:py-28" aria-labelledby="focus-title">
      
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#f2cf45]/10 via-transparent to-transparent"></div>

      <div className="relative z-10 mx-auto max-w-7xl">
        
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between md:mb-16">
          <div data-reveal className="max-w-2xl">
            <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-px w-8 bg-[#f2cf45]"></span> Our focus areas
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl" id="focus-title">
              Where we create <span className="text-[#176f4e]">impact</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#596a60] md:text-base" data-reveal>
            Five connected priorities, shaped around community needs for a sustainable and inclusive future.
          </p>
        </div>

        {/* Modern Grid */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {focusAreas.map(([icon, firstLine, secondLine], index) => {
            // Make the first card span 2 columns on large screens
            const isLarge = index === 0;
            
            return (
              <article 
                key={firstLine} 
                className={`group relative flex min-h-[145px] flex-col justify-between overflow-hidden rounded-2xl border border-[#e3ece5] bg-white p-3 shadow-sm md:min-h-[260px] md:p-6 md:transition-all md:duration-500 md:hover:-translate-y-2 md:hover:shadow-[0_20px_40px_rgb(23,111,78,0.08)] ${
                  isLarge ? "col-span-2 sm:col-span-2 lg:col-span-2 md:min-h-[300px]" : ""
                }`}
                data-reveal 
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {/* Smooth Dark Green Expandable Background */}
                <div className="absolute inset-0 bg-[#073f2b] origin-bottom scale-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-y-100"></div>

                {/* Subtle Yellow Glow */}
                <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#f2cf45]/20 blur-2xl scale-0 transition-transform duration-700 group-hover:scale-150"></div>

                {/* Icon */}
                <div className="relative z-10 mb-3 md:mb-8">
                  <span className="inline-grid h-10 w-10 place-items-center rounded-xl bg-[#f1f7f2] text-lg shadow-sm md:h-16 md:w-16 md:text-3xl md:transition-all md:duration-500 md:group-hover:bg-[#176f4e] md:group-hover:text-[#f2cf45] md:group-hover:scale-110">
                    {icon}
                  </span>
                </div>

                {/* Text Content */}
                <div className="relative z-10 mt-auto">
                  <h3 className={`font-bold leading-snug text-[#12392d] transition-colors duration-300 group-hover:text-white ${
                    isLarge ? "text-lg sm:text-4xl" : "text-sm sm:text-2xl"
                  }`}>
                    {firstLine} <br />
                    <span className="text-[#176f4e] transition-colors duration-300 group-hover:text-[#f2cf45]">
                      {secondLine}
                    </span>
                  </h3>
                  
                  {/* Bottom line indicator */}
                  <div className="mt-6 flex items-center justify-between">
                     <div className="h-1 w-8 rounded-full bg-[#f2cf45] transition-all duration-500 group-hover:w-20"></div>
                     <span className="text-xl text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 -translate-x-2 pr-2">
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