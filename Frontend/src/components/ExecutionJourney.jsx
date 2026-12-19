import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Award, Compass, Search, Sprout, Target } from "lucide-react";
import { SECTION_SEAM_CLASS } from "../utils/motion";
import { useHomeGsapSection } from "../utils/gsapHome";

const stages = [
  {
    step: "01",
    shortTitle: "Need",
    title: "Need Assessment",
    brief: "Listening to farmers and families on the ground.",
    detail:
      "Our teams begin in the field—speaking directly with farmers, youth, and households to understand real local challenges.",
    withLabel: "Villages · Local Households · Field Teams",
    icon: Search,
  },
  {
    step: "02",
    shortTitle: "Co-Design",
    title: "Co-Design",
    brief: "Planning alongside FPOs and women's groups.",
    detail:
      "Initiatives are shaped together with Farmer Producer Organizations, self-help groups, and subject mentors rather than imposed externally.",
    withLabel: "FPOs · Women SHGs · Domain Mentors",
    icon: Compass,
  },
  {
    step: "03",
    shortTitle: "Training",
    title: "Field Training",
    brief: "Workshops, crop advisory, and practical skills.",
    detail:
      "Specialists run hands-on agronomy training, plantation drives, youth digital & career guidance, and preventive health camps.",
    withLabel: "Rural Youth · Women Artisans · Specialists",
    icon: Sprout,
  },
  {
    step: "04",
    shortTitle: "Ownership",
    title: "Local Ownership",
    brief: "Helping communities sustain progress themselves.",
    detail:
      "Strengthening local leadership and cooperative market linkages so communities thrive independently long after launch.",
    withLabel: "Community Leaders · Cooperatives · CSR Partners",
    icon: Award,
  },
];

export default function ExecutionJourney() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);
  useHomeGsapSection(sectionRef);

  const current = stages[active];

  const handlePrev = () => setActive((prev) => (prev === 0 ? stages.length - 1 : prev - 1));
  const handleNext = () => setActive((prev) => (prev + 1) % stages.length);

  return (
    <section
      ref={sectionRef}
      id="execution-journey"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-white px-4 py-12 sm:px-6 sm:py-18 md:py-24`}
    >
      <div className="mx-auto max-w-6xl">
        {/* Clean Editorial Header */}
        <div
          className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
          data-gsap="left"
        >
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-[#fafaf9] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
              <Target size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
              <span>Implementation</span>
            </p>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
              From field need to <span className="text-[#8f7239]">local ownership.</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#475569] sm:text-sm">
            Four clear steps guiding every grassroots programme.
          </p>
        </div>

        {/* Open 4-Step Connected Horizontal Flow (One Line on Both Phone & Desktop) */}
        <div className="relative mt-8 sm:mt-14" data-gsap-group>
          {/* Mobile Continuous Horizontal Track Across All 4 Centers */}
          <div
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-5 h-px bg-[#e2e8f0] md:hidden"
            aria-hidden="true"
          >
            <div
              className="h-full bg-[#8f7239] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ width: `${(active / (stages.length - 1)) * 100}%` }}
            />
          </div>

          <div className="grid grid-cols-4 gap-2 md:gap-6">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === active;
              const isCompleted = idx < active;

              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActive(idx)}
                  onMouseEnter={() => setActive(idx)}
                  data-gsap-item
                  className="group relative flex flex-col items-center text-center focus:outline-none md:items-start md:text-left"
                >
                  {/* Desktop Inter-Step Connector Line */}
                  {idx < stages.length - 1 && (
                    <span
                      className="pointer-events-none absolute left-[56px] -right-4 top-[22px] hidden h-px overflow-hidden bg-[#e2e8f0] md:block"
                      aria-hidden="true"
                    >
                      <span
                        className={`block h-full bg-[#8f7239] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isCompleted ? "w-full" : "w-0"
                        }`}
                      />
                    </span>
                  )}

                  <div className="relative z-10 flex flex-col items-center gap-1.5 bg-white px-1 md:flex-row md:gap-3 md:px-0 md:pr-2">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-lg border transition-all duration-300 md:h-11 md:w-11 ${
                        isActive
                          ? "border-[#0f172a] bg-[#0f172a] text-[#d6be8a] shadow-sm"
                          : isCompleted
                            ? "border-[#8f7239]/50 bg-[#fafaf9] text-[#8f7239]"
                            : "border-[#e2e8f0] bg-white text-[#64748b] group-hover:border-[#8f7239] group-hover:text-[#0f172a]"
                      }`}
                    >
                      <Icon size={17} strokeWidth={1.8} className="md:h-[18px] md:w-[18px]" />
                    </span>
                    <span
                      className={`text-[10px] font-bold tracking-wider transition-colors duration-200 md:text-xs ${
                        isActive || isCompleted ? "text-[#8f7239]" : "text-[#94a3b8]"
                      }`}
                    >
                      {stage.step}
                    </span>
                  </div>

                  {/* Mobile Compact 1-Word Label */}
                  <span
                    className={`mt-1 text-[11px] font-bold leading-tight tracking-tight md:hidden ${
                      isActive ? "text-[#0f172a]" : "text-[#64748b]"
                    }`}
                  >
                    {stage.shortTitle}
                  </span>

                  {/* Desktop Full Title & Brief */}
                  <h3
                    className={`mt-4 hidden text-base font-bold tracking-tight transition-colors duration-200 md:block ${
                      isActive ? "text-[#0f172a]" : "text-[#475569] group-hover:text-[#0f172a]"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-1 hidden text-xs leading-relaxed text-[#64748b] md:block">
                    {stage.brief}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Single-Row Active Stage Narrative + Minimal Step Controls */}
        <div
          key={current.step}
          className="mt-8 flex flex-col justify-between gap-5 border-t border-[#e2e8f0] pt-6 sm:mt-10 sm:flex-row sm:items-end sm:pt-7 animate-[hero-enter-left_340ms_cubic-bezier(0.22,1,0.36,1)_both]"
        >
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#8f7239]">
              {current.step} — {current.title}
            </p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#0f172a] sm:text-[17px]">
              {current.detail}
            </p>
            <p className="mt-2.5 text-xs text-[#64748b]">
              Working with: <span className="font-medium text-[#334155]">{current.withLabel}</span>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/activities"
              className="mr-1 text-xs font-semibold text-[#0f172a] underline decoration-[#cbd5e1] underline-offset-4 transition-colors hover:decoration-[#0f172a]"
            >
              View work
            </Link>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous stage"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#0f172a] transition-colors hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
            >
              <ArrowLeft size={15} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next stage"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#0f172a] transition-colors hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
            >
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
