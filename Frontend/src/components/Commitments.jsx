const commitments = [
  {
    title: "Environmental stewardship",
    category: "Environment",
    description:
      "We protect the environment through afforestation, biodiversity conservation, responsible waste and water management, pollution control, and climate action. We encourage communities to help create a cleaner, greener, healthier future.",
  },
  {
    title: "Sustainable community programs",
    category: "Long-term ownership",
    description:
      "We design welfare programs with a clear path to local ownership. By training community leaders, working with FPOs and SHGs, and using practical digital tools, we help communities build the skills and systems to sustain progress.",
  },
  {
    title: "Inclusive social welfare",
    category: "Social welfare",
    description:
      "We work alongside underserved communities to strengthen access to essential support, protect dignity, and foster inclusion. Local initiatives and partnerships help individuals and families build resilience.",
  },
  {
    title: "Education and innovation",
    category: "Learning",
    description:
      "We support future-ready learning, practical skills, and thoughtful innovation—helping learners build confidence, adapt to change, and find solutions to the challenges around them.",
  },
  {
    title: "Empowering women, youth, and farmers",
    category: "Opportunity",
    description:
      "We connect people with opportunities, resources, and education that help them realise their potential, overcome barriers, and build more independent livelihoods.",
  },
  {
    title: "Health and well-being",
    category: "Community health",
    description:
      "We value the well-being of individuals and communities. Our work supports better access to healthcare, mental health awareness, and practical knowledge that can improve everyday well-being.",
  },
];

export default function Commitments() {
  return (
    <section
      className="border-y border-[#e8eee9] bg-[#fbfcfa] px-5 py-16 md:py-24"
      id="commitments"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 grid gap-5 md:grid-cols-[1fr_.8fr] md:items-end lg:mb-16">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]"></span>
              How we work
            </p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl">
              Our <span className="text-[#176f4e]">commitments</span>
            </h2>
          </div>
          <p
            className="max-w-xl text-sm leading-relaxed text-[#596a60] md:justify-self-end md:text-base"
            data-reveal
          >
            The principles that guide our work with people, communities, and
            partners—turning shared goals into lasting progress.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {commitments.map((commitment, index) => (
            <article
              className="group relative overflow-hidden rounded-2xl border border-[#dfe9e1] bg-white p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#073f2b] hover:bg-[#073f2b] hover:shadow-2xl"
              data-reveal
              key={commitment.title}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Left Yellow Accent Bar on Hover */}
              <div className="absolute left-0 top-0 h-full w-1.5 bg-[#f2cf45] scale-y-0 origin-top transition-transform duration-500 group-hover:scale-y-100"></div>

              {/* Big Background Number */}
              <span className="absolute -right-2 -top-6 text-8xl font-black text-[#12392d]/5 transition-colors duration-500 group-hover:text-white/5 select-none pointer-events-none">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-10 flex flex-col h-full">
                {/* Category Badge */}
                <div className="mb-5 flex items-center gap-2">
                  <span className="flex h-2 w-2 rounded-full bg-[#e6bd4b] transition-all duration-300 group-hover:scale-150 group-hover:bg-[#f2cf45]"></span>
                  <span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#176f4e] transition-colors duration-300 group-hover:text-[#f2cf45]">
                    {commitment.category}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mb-3 text-xl font-bold leading-snug text-[#12392d] transition-colors duration-300 group-hover:text-white">
                  {commitment.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-[#596a60] transition-colors duration-300 group-hover:text-slate-300 flex-grow">
                  {commitment.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Callout Box */}
        <div
          className="mt-10 relative overflow-hidden rounded-3xl bg-[#073f2b] p-8 sm:p-10 md:grid md:grid-cols-[.8fr_1.2fr] md:items-center md:gap-10 lg:mt-14 lg:p-12 shadow-xl"
          data-reveal
        >
          {/* Decorative background circles */}
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/5 blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-[#f2cf45]/10 blur-xl"></div>

          <div className="relative z-10">
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[#f2cf45]">
              From expertise to action
            </p>
            <h3 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
              Local impact, <br className="hidden sm:block" /> built together.
            </h3>
          </div>
          <div className="relative z-10 mt-6 md:mt-0">
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              We bridge the gap between institutional expertise and grassroots
              execution. Our diverse pool of specialists—spanning corporate
              leaders, government scholars, and retired industry veterans—delivers
              tailored training and professional mentorship. We focus on
              supporting self-employment and long-term commercial sustainability
              for farmers, youth, and women-led enterprises.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}