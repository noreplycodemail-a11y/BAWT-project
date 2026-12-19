import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Sprout,
  Users,
} from "lucide-react";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";

const commitments = [
  {
    title: "Environmental stewardship",
    line: "Afforestation & climate care.",
    icon: Leaf,
  },
  {
    title: "Local ownership",
    line: "Self-sustaining FPOs & SHGs.",
    icon: Users,
  },
  {
    title: "Inclusive welfare",
    line: "Dignified support for every family.",
    icon: HeartHandshake,
  },
  {
    title: "Education & skills",
    line: "Practical, future-ready learning.",
    icon: GraduationCap,
  },
  {
    title: "Livelihood growth",
    line: "Independent incomes for rural youth.",
    icon: Sprout,
  },
  {
    title: "Community health",
    line: "Accessible care & wellness.",
    icon: HeartPulse,
  },
];

export default function Commitments() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = commitments[activeIndex];
  const ActiveIcon = activeItem.icon;

  return (
    <section
      id="commitments"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-12 sm:px-6 sm:py-18 md:py-24`}
    >
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:gap-14">
        {/* Left Zone: Executive Header + Live Principle Preview + CTA */}
        <div data-reveal="left">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155] shadow-2xs">
            <CheckCircle2 size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
            <span>How We Work</span>
          </p>

          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:mt-5 sm:text-5xl">
            Our <span className="text-[#8f7239]">commitments</span>
          </h2>

          <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#475569] sm:mt-4 sm:text-base">
            Six foundational principles guiding transparent, community-owned progress.
          </p>

          {/* Clean Light Active Principle Card (Syncs with Right List) */}
          <div className="mt-6 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-[0_14px_34px_rgba(15,23,42,0.05)] sm:rounded-[24px] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#e2e8f0] bg-[#fafaf9] text-[#8f7239]">
                <ActiveIcon size={19} strokeWidth={1.8} />
              </span>
              <span className="rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#8f7239]">
                {String(activeIndex + 1).padStart(2, "0")} / 06
              </span>
            </div>
            <h3 className="mt-4 text-lg font-bold tracking-tight text-[#0f172a] sm:text-xl">
              {activeItem.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
              {activeItem.line}
            </p>
          </div>

          <Link
            to="/activities"
            className={`${BTN_SHIMMER_CLASS} group mt-6 inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:px-7 sm:py-3.5 sm:text-sm`}
          >
            Explore our work
            <ArrowUpRight
              size={15}
              className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Right Zone: Single Unified Rounded White Ledger Container */}
        <div
          className="rounded-[26px] border border-[#e2e8f0]/90 bg-white p-2.5 shadow-[0_22px_54px_rgba(15,23,42,0.06)] sm:rounded-[34px] sm:p-4"
          data-reveal="right"
          style={{ transitionDelay: "90ms" }}
        >
          <div className="space-y-1.5">
            {commitments.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeIndex === index;

              return (
                <div
                  key={item.title}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  data-reveal="scale"
                  style={{ transitionDelay: `${index * 55}ms` }}
                >
                  <div
                    className={`group flex cursor-pointer items-center gap-3.5 rounded-2xl border px-3.5 py-3.5 transition-all duration-300 sm:gap-4 sm:rounded-[20px] sm:px-5 sm:py-4 ${
                      isActive
                        ? "border-[#e2e8f0] bg-[#fafaf9] shadow-2xs"
                        : "border-transparent bg-white hover:border-[#e2e8f0]/80 hover:bg-[#fafaf9]/70"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 sm:h-11 sm:w-11 ${
                        isActive
                          ? "border-[#0f172a] bg-[#0f172a] text-[#d6be8a]"
                          : "border-[#e2e8f0] bg-[#fafaf9] text-[#0f172a]"
                      }`}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-[13.5px] font-bold leading-snug tracking-tight transition-colors duration-300 sm:text-base ${
                          isActive ? "text-[#8f7239]" : "text-[#0f172a]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-0.5 text-[11.5px] leading-snug text-[#64748b] sm:text-[13.5px]">
                        {item.line}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`text-xs font-bold tracking-wider transition-colors duration-300 sm:text-sm ${
                          isActive ? "text-[#8f7239]" : "text-[#94a3b8]"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isActive ? "scale-100 bg-[#8f7239]" : "scale-0 bg-transparent"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}