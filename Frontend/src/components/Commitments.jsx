import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import commitmentsBg from "../../assets/commitments-bg.jpg";
import { SECTION_SEAM_CLASS } from "../utils/motion";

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
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#dfe8e1] bg-white px-5 py-16 md:py-24`}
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
          {/* <p
            className="max-w-xl text-sm leading-relaxed text-[#596a60] md:justify-self-end md:text-base"
            data-reveal="right"
            style={{ transitionDelay: "90ms" }}
          >
            The principles that guide our work with people, communities, and
            partners—turning shared goals into lasting progress.
          </p> */}
        </div>

        {/* Editorial List Layout */}
        <div ref={rowsRef} className="border-t border-[#dfe9e1]">
          {commitments.map((commitment, index) => (
            <div
              key={commitment.title}
              data-reveal
              style={{ transitionDelay: `${index * 60}ms` }}
              className={index >= 4 && !showAll ? "hidden md:block" : "block"}
            >
              <div
                className="group relative isolate grid gap-3 overflow-hidden border-b border-[#dfe9e1] py-5 transition-colors duration-500 before:pointer-events-none before:absolute before:inset-0 before:z-0 before:origin-left before:scale-x-0 before:bg-[linear-gradient(115deg,#e5f1e6,#f3f7e8)] before:transition-transform before:duration-[450ms] before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:scale-x-100 focus-within:before:scale-x-100 [&>:not([data-commitment-bar])]:relative [&>:not([data-commitment-bar])]:z-[1] md:grid-cols-[120px_1fr_1.2fr] md:items-center md:gap-10 md:py-8"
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
      
      </div>
    </section>
  );
}