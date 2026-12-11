import { useState } from "react";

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
  const [showAll, setShowAll] = useState(false);

  return (
    <section
      className="border-y border-[#e8eee9] bg-[#fbfcfa] px-4 py-10 md:px-5 md:py-28"
      id="commitments"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-6 grid gap-3 md:mb-12 md:grid-cols-[1fr_.8fr] md:items-end lg:mb-20">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]"></span>
              How we work
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl">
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

        {/* Editorial List Layout */}
        <div className="border-t border-[#dfe9e1]">
          {commitments.map((commitment, index) => (
            <div
              key={commitment.title}
              className={`group relative grid gap-2 border-b border-[#dfe9e1] py-4 md:grid-cols-[120px_1fr_1.2fr] md:items-center md:gap-10 md:py-10 md:transition-colors md:duration-500 md:hover:bg-[#f3f8f4] ${
                index >= 4 && !showAll ? "hidden md:grid" : "grid"
              }`}
              data-reveal
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {/* Left Yellow Bar on Hover */}
              <div className="absolute left-0 top-0 h-full w-1 bg-[#f2cf45] scale-y-0 origin-top transition-transform duration-500 group-hover:scale-y-100"></div>

              {/* Column 1: Number & Category */}
              <div className="flex flex-row items-center justify-between gap-3 pl-3 md:flex-col md:items-start md:justify-start md:gap-2 md:pl-6">
                <span className="text-2xl font-black text-[#12392d]/10 md:text-4xl md:transition-colors md:duration-500 md:group-hover:text-[#176f4e]/20">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#176f4e] md:mt-2">
                  {commitment.category}
                </span>
              </div>

              {/* Column 2: Title */}
              <div className="pl-4 md:pl-0">
                <h3 className="text-base font-bold leading-snug text-[#12392d] md:text-3xl md:transition-colors md:duration-300 md:group-hover:text-[#176f4e]">
                  {commitment.title}
                </h3>
              </div>

              {/* Column 3: Description */}
              <div className="pl-4 md:pl-0">
                <p className="line-clamp-2 text-xs leading-relaxed text-[#596a60] md:line-clamp-none md:text-base">
                  {commitment.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="mt-5 w-full rounded-full border border-[#176f4e]/25 py-3 text-xs font-bold text-[#176f4e] md:hidden"
          onClick={() => setShowAll((current) => !current)}
          aria-expanded={showAll}
        >
          {showAll ? "Show less" : "View all commitments"}
        </button>

        {/* Bottom Callout Box - Upgraded */}
        <div
          className="mt-16 relative overflow-hidden rounded-[2rem] bg-[#073f2b] p-8 sm:p-12 md:grid md:grid-cols-[.8fr_1.2fr] md:items-center md:gap-12 lg:mt-24 lg:p-16 shadow-2xl"
          data-reveal
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 h-64 w-64 rounded-full bg-[#f2cf45]/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 h-48 w-48 rounded-full bg-[#176f4e]/40 blur-2xl"></div>

          <div className="relative z-10">
            <p className="inline-block rounded-full bg-[#f2cf45]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[.14em] text-[#f2cf45]">
              From expertise to action
            </p>
            <h3 className="mt-6 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
              Local impact, <br className="hidden sm:block" /> built together.
            </h3>
          </div>
          <div className="relative z-10 mt-8 md:mt-0 border-l-2 border-[#f2cf45]/30 pl-6 md:pl-8">
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg">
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