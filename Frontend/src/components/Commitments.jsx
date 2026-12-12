import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import commitmentsBg from "../../assets/commitments-bg.jpg";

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
  const rowsRef = useRef(null);

  useEffect(() => {
    if (!showAll || !rowsRef.current) return;
    rowsRef.current.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add("is-visible");
    });
  }, [showAll]);

  return (
    <section
      className="section-seam relative overflow-hidden border-t border-[#dfe8e1] bg-white px-5 py-16 md:py-24"
      id="commitments"
    >
      {/* Natural-Ratio Botanical Silk Waves (Softly Feathered Top & Bottom) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={commitmentsBg}
          alt=""
          className="absolute inset-x-0 top-0 h-auto w-full opacity-75 [mask-image:linear-gradient(to_bottom,transparent_0%,black_24%,black_72%,transparent_100%)]"
        />
        <img
          src={commitmentsBg}
          alt=""
          className="absolute inset-x-0 bottom-0 h-auto w-full rotate-180 opacity-60 [mask-image:linear-gradient(to_bottom,transparent_0%,black_24%,black_72%,transparent_100%)]"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-10 grid gap-4 md:mb-16 md:grid-cols-[1fr_.8fr] md:items-end lg:mb-20">
          <div data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]" data-reveal="line"></span>
              How we work
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl">
              Our <span className="text-[#176f4e]">commitments</span>
            </h2>
          </div>
          <p
            className="max-w-xl text-sm leading-relaxed text-[#596a60] md:justify-self-end md:text-base"
            data-reveal="right"
            style={{ transitionDelay: "90ms" }}
          >
            The principles that guide our work with people, communities, and
            partners—turning shared goals into lasting progress.
          </p>
        </div>

        {/* Editorial List Layout */}
        <div ref={rowsRef} className="border-t border-[#dfe9e1]">
          {commitments.map((commitment, index) => (
            <div
              key={commitment.title}
              className={`commitment-card group relative grid gap-3 border-b border-[#dfe9e1] py-5 transition-colors duration-500 hover:bg-[#f3f8f4] md:grid-cols-[120px_1fr_1.2fr] md:items-center md:gap-10 md:py-8 ${
                index >= 4 && !showAll ? "hidden md:grid" : "grid"
              }`}
              data-reveal
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              {/* Left Yellow Bar on Hover */}
              <div
                data-commitment-bar="true"
                className="pointer-events-none absolute left-0 top-0 z-10 h-full w-1 origin-top scale-y-0 bg-[#f2cf45] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100"
              ></div>

              {/* Column 1: Number & Category */}
              <div className="flex flex-row items-center justify-between gap-3 pl-4 md:flex-col md:items-start md:justify-start md:gap-2 md:pl-6">
                <span className="text-2xl font-black text-[#12392d]/5 transition-all duration-500 group-hover:text-[#176f4e]/20 md:text-5xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex items-center gap-2 md:mt-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#f2cf45] scale-0 transition-transform duration-300 group-hover:scale-100"></span>
                  <span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#176f4e]">
                    {commitment.category}
                  </span>
                </div>
              </div>

              {/* Column 2: Title */}
              <div className="pl-4 md:pl-0">
                <h3 className="text-xl font-bold leading-snug text-[#12392d] transition-colors duration-300 group-hover:text-[#176f4e] md:text-2xl lg:text-3xl">
                  {commitment.title}
                </h3>
              </div>

              {/* Column 3: Description */}
              <div className="pl-4 md:pl-0">
                <p className="line-clamp-2 text-sm leading-relaxed text-[#596a60] transition-colors duration-300 group-hover:text-[#2a4236] md:line-clamp-none md:text-base">
                  {commitment.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="mt-6 w-full rounded-full border border-[#176f4e]/25 py-3.5 text-sm font-bold text-[#176f4e] transition-all duration-300 hover:bg-[#176f4e] hover:text-white md:hidden"
          onClick={() => setShowAll((current) => !current)}
          aria-expanded={showAll}
        >
          {showAll ? "Show less" : "View all commitments"}
        </button>

        {/* Bottom Callout Box - Premium Glass & Glow */}
       <div
  className="mt-12 relative overflow-hidden rounded-lg bg-[#073f2b] py-6 px-6 shadow-2xl sm:py-8 sm:px-8 md:grid md:grid-cols-[1fr_1.2fr] md:items-center md:gap-8 lg:mt-16 lg:py-10 lg:px-10"
  data-reveal="scale"
>
  {/* Decorative Living Orbs */}
  <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#f2cf45]/20 blur-3xl"></div>
  <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-[#176f4e]/60 blur-2xl"></div>
  <div className="pointer-events-none absolute inset-0 rounded-lg border border-white/10"></div>

  <div className="relative z-10">
    <p className="inline-flex items-center gap-2 rounded-full border border-[#f2cf45]/30 bg-[#f2cf45]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#f2cf45] backdrop-blur-sm">
      <span className="h-1.5 w-1.5 rounded-full bg-[#f2cf45] animate-pulse"></span>
      From expertise to action
    </p>
    {/* br tag removed & responsive text size */}
    <h3 className="mt-3 text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">
      Local impact, built together.
    </h3>
    <a 
      href="#partner" 
      className="mt-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#f2cf45] transition-colors hover:text-white"
    >
      Start a conversation 
      <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-1" />
    </a>
  </div>

  <div className="relative z-10 mt-5 md:mt-0">
    <div className="rounded-md border border-white/10 bg-white/5 p-3 sm:p-4 backdrop-blur-md">
      <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
        We bridge institutional expertise and grassroots execution. Our specialists deliver tailored training and mentorship to build self-sustaining livelihoods for farmers, youth, and women-led enterprises.
      </p>
    </div>
  </div>
</div>
      </div>
    </section>
  );
}