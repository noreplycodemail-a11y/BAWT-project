import { useState } from "react";
import { ArrowLeft, ArrowRight, Award, Compass, Search, Sprout, Target } from "lucide-react";
import { SECTION_SEAM_CLASS } from "../utils/motion";

const journeyStages = [
  {
    step: "01",
    shortLabel: "Need",
    title: "Need Assessment",
    tag: "Baseline & Listening",
    headline: "Mapping ground realities before designing solutions",
    summary:
      "Field teams engage village elders, farmers, and households directly to identify local priorities across crop resilience, skill access, nutrition, and ecology.",
    stakeholders: ["Gram Panchayats", "Local Households", "Field Coordinators"],
    outcome: "Cluster Need Brief & Resource Plan",
    icon: Search,
  },
  {
    step: "02",
    shortLabel: "Co-Design",
    title: "Cohort Co-Design",
    tag: "Structured Alignment",
    headline: "Building practical tracks with local collectives",
    summary:
      "Initiatives are structured alongside Farmer Producer Organizations (FPOs), Women Self-Help Groups (SHGs), and specialists so interventions fit regional contexts.",
    stakeholders: ["FPOs & SHGs", "Agri & Skill Mentors", "CSR Partners"],
    outcome: "Participatory Rollout Blueprint",
    icon: Compass,
  },
  {
    step: "03",
    shortLabel: "Deliver",
    title: "Field Execution",
    tag: "Training & Delivery",
    headline: "Hands-on workshops, advisory, and practical tools",
    summary:
      "Subject experts deliver on-ground agronomy training, plantation stewardship, youth digital & career skilling, and preventive community wellness outreach.",
    stakeholders: ["Rural Youth", "Women Artisans", "Specialist Consortium"],
    outcome: "Cluster Workshops & Field Mentorship",
    icon: Sprout,
  },
  {
    step: "04",
    shortLabel: "Own",
    title: "Local Ownership",
    tag: "Sustained Continuity",
    headline: "Transitioning stewardship to self-reliant communities",
    summary:
      "Programs strengthen peer governance, cooperative market linkages, and local leadership so progress continues independently well beyond initial support.",
    stakeholders: ["Community Leaders", "Self-Reliant FPOs", "Long-Term Partners"],
    outcome: "Community-Owned Continuity",
    icon: Award,
  },
];

export default function ExecutionJourney() {
  const [activeStep, setActiveStep] = useState(0);
  const current = journeyStages[activeStep];
  const progressWidth = `${(activeStep / (journeyStages.length - 1)) * 100}%`;

  const goPrev = () => setActiveStep((prev) => (prev === 0 ? journeyStages.length - 1 : prev - 1));
  const goNext = () => setActiveStep((prev) => (prev + 1) % journeyStages.length);

  return (
    <section
      id="execution-journey"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-white px-4 py-12 sm:px-6 sm:py-18 md:py-24`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center" data-reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-[#fafaf9] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
            <Target size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
            <span>Implementation Model</span>
          </p>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:text-4xl lg:text-[2.75rem]">
            From Field Need to <span className="text-[#8f7239]">Local Ownership.</span>
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#475569] sm:mt-3.5 sm:text-base">
            A transparent four-stage execution cycle turning grassroots priorities into self-sustaining impact.
          </p>
        </div>

        {/* Interactive Connected Stepper Container */}
        <div
          className="mt-8 rounded-[26px] border border-[#e2e8f0] bg-[#f5f4f0] p-4 shadow-[0_18px_46px_rgba(15,23,42,0.04)] sm:mt-12 sm:rounded-[34px] sm:p-8 lg:p-10"
          data-reveal="scale"
          style={{ transitionDelay: "80ms" }}
        >
          {/* Desktop & Tablet Horizontal Connected Nodes */}
          <div className="relative hidden md:block">
            {/* Track Line spanning center of 1st node to center of 4th node */}
            <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-6 h-[2px] rounded-full bg-[#e2e8f0]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0f172a] to-[#8f7239] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ width: progressWidth }}
              />
            </div>

            <div className="relative z-10 grid grid-cols-4 gap-4">
              {journeyStages.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeStep;
                const isPast = idx < activeStep;

                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    onMouseEnter={() => setActiveStep(idx)}
                    className="group flex flex-col items-center text-center focus:outline-none"
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? "scale-110 border-[#0f172a] bg-[#0f172a] text-[#d6be8a] shadow-[0_12px_26px_rgba(15,23,42,0.15)] ring-4 ring-[#8f7239]/15"
                          : isPast
                            ? "border-[#8f7239]/45 bg-white text-[#8f7239] shadow-2xs"
                            : "border-[#cbd5e1] bg-white text-[#64748b] group-hover:border-[#8f7239] group-hover:text-[#0f172a]"
                      }`}
                    >
                      <Icon size={19} strokeWidth={1.8} />
                    </span>

                    <span
                      className={`mt-3 text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${
                        isActive ? "text-[#8f7239]" : "text-[#94a3b8]"
                      }`}
                    >
                      Stage {stage.step}
                    </span>

                    <span
                      className={`mt-1 text-sm font-bold tracking-tight transition-colors duration-300 lg:text-[15.5px] ${
                        isActive ? "text-[#0f172a]" : "text-[#475569] group-hover:text-[#0f172a]"
                      }`}
                    >
                      {stage.title}
                    </span>

                    <span className="mt-0.5 text-[11.5px] text-[#64748b]">
                      {stage.tag}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Compact 4-Step Selector */}
          <div className="grid grid-cols-4 gap-1.5 md:hidden">
            {journeyStages.map((stage, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition-all duration-200 ${
                    isActive
                      ? "border-[#0f172a] bg-[#0f172a] text-white shadow-sm"
                      : "border-[#e2e8f0] bg-white text-[#475569]"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold tracking-wider ${
                      isActive ? "text-[#d6be8a]" : "text-[#8f7239]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <span className="mt-0.5 text-[11px] font-semibold leading-tight">
                    {stage.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Split Detail Stage Panel */}
          <div className="mt-5 rounded-2xl border border-[#e2e8f0]/90 bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,0.05)] sm:mt-8 sm:rounded-[26px] sm:p-7 lg:p-8">
            <div
              key={current.step}
              className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.95fr] lg:gap-10 animate-[hero-enter-left_380ms_cubic-bezier(0.22,1,0.36,1)_both]"
            >
              {/* Left Narrative */}
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#8f7239]">
                  <span>Stage {current.step} of 04</span>
                  <span className="text-[#cbd5e1]">·</span>
                  <span className="text-[#334155]">{current.tag}</span>
                </p>

                <h3 className="mt-3.5 text-xl font-extrabold leading-snug tracking-tight text-[#0f172a] sm:text-2xl lg:text-[1.65rem]">
                  {current.headline}
                </h3>

                <p className="mt-2.5 text-xs leading-relaxed text-[#475569] sm:mt-3 sm:text-[15.5px]">
                  {current.summary}
                </p>
              </div>

              {/* Right Clean Light Deliverable Box */}
              <div className="rounded-2xl border border-[#e2e8f0] bg-[#fafaf9] p-5 text-[#0f172a] sm:p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8f7239]">
                  Who Participates
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {current.stakeholders.map((person) => (
                    <span
                      key={person}
                      className="rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[11px] font-medium text-[#334155] shadow-2xs"
                    >
                      {person}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748b]">
                      Stage Outcome
                    </p>
                    <p className="mt-1 text-xs font-bold text-[#0f172a] sm:text-sm">
                      {current.outcome}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous stage"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#0f172a] shadow-2xs transition-colors hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next stage"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#cbd5e1] bg-white text-[#0f172a] shadow-2xs transition-colors hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
