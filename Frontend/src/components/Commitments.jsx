import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Sprout,
  Users,
} from "lucide-react";
import commitmentsBg from "../../assets/commitments-bg.jpg";
import {
  SECTION_SEAM_CLASS,
  SPOTLIGHT_CARD_CLASS,
  handleSpotlightMove,
} from "../utils/motion";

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
  return (
    <section
      id="commitments"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t-2 border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`}
    >
      {/* Subtle Background */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <img
          src={commitmentsBg}
          alt=""
          className="absolute inset-x-0 top-0 h-auto w-full opacity-15 grayscale [mask-image:linear-gradient(to_bottom,transparent_0%,black_24%,black_75%,transparent_100%)]"
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.4fr] lg:items-start lg:gap-14">
        {/* Left Sticky Header */}
        <div className="lg:sticky lg:top-28" data-reveal="left">
          <p className="mb-2 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.15em] text-[#ca8a04] sm:mb-3 sm:text-xs">
            <span className="h-0.5 w-6 bg-[#ca8a04] sm:w-7" data-reveal="line" />
            How we work
          </p>

          <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-5xl">
            Our <span className="text-[#ca8a04]">commitments</span>
          </h2>

          <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-[#475569] sm:mt-4 sm:text-base">
            Six simple principles guiding sustainable, community-led change.
          </p>

          <Link
            to="/activities"
            className="group mt-4 inline-flex items-center gap-2 rounded-full bg-[#f2cf45] px-4 py-2 text-xs font-bold text-[#0b1324] transition-all duration-300 hover:bg-[#fde047] hover:shadow-md sm:mt-7 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm"
          >
            Explore our work
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4"
            />
          </Link>
        </div>

        {/* Right 2x3 Minimal Card Grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
          {commitments.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 60}ms` }}
              >
                <div
                  onPointerMove={(e) => handleSpotlightMove(e)}
                  style={{ "--spotlight-color": "rgb(242 207 69 / 12%)" }}
                  className={`${SPOTLIGHT_CARD_CLASS} group relative h-full rounded-lg border border-[#e2e8f0] bg-white/95 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ca8a04]/45 hover:shadow-[0_16px_36px_rgba(15,23,42,0.07)] sm:rounded-xl sm:p-6`}
                >
                  {/* Top Hover Accent Bar */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#f2cf45] to-[#0073e5] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />

                  {/* Icon + Number */}
                  <div className="mb-2.5 flex items-center justify-between sm:mb-5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f8fafc] text-[#ca8a04] ring-1 ring-[#e2e8f0] transition-colors duration-300 group-hover:bg-[#f2cf45] group-hover:text-[#0b1324] group-hover:ring-[#f2cf45] sm:h-10 sm:w-10">
                      <Icon size={16} strokeWidth={1.9} className="sm:h-[19px] sm:w-[19px]" />
                    </span>

                    <span className="text-xs font-bold tracking-wider text-[#94a3b8] transition-colors duration-300 group-hover:text-[#ca8a04] sm:text-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Minimal Title + 1 Line */}
                  <h3 className="text-[13px] font-bold leading-snug tracking-tight text-[#0f172a] transition-colors duration-300 group-hover:text-[#ca8a04] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#64748b] sm:mt-1.5 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                    {item.line}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}