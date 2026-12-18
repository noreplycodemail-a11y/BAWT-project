import { Link, useLocation } from "react-router-dom";
import farmerImage from "../../assets/image-4.jpeg";
import communityImage from "../../assets/image-5.jpeg";
import workshopImage from "../../assets/image-6.jpeg";

import {
  ArrowUpRight,
  ArrowRight,
  Leaf,
  Users,
  GraduationCap,
} from "lucide-react";

import {
  SECTION_SEAM_CLASS,
  handleSpotlightMove,
} from "../utils/motion";

const initiatives = [
  {
    image: farmerImage,
    title: "Farmer Capacity Building",
    description:
      "Practical agronomy skills and income opportunities for farming families.",
    icon: Leaf,
  },
  {
    image: communityImage,
    title: "Community Skills & Livelihoods",
    description:
      "Hands-on skill training for self-reliant local livelihoods.",
    icon: Users,
  },
  {
    image: workshopImage,
    title: "Expert-led Workshops",
    description:
      "Direct mentorship from domain specialists and industry veterans.",
    icon: GraduationCap,
  },
];

export default function Impact() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <section
      id="impact"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t-2 border-[#e2e8f0] bg-white px-4 py-10 text-[#0f172a] sm:px-5 sm:py-16 md:py-24`}
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#e8eef6]/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#eef2f7]/60 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-10 sm:gap-8 lg:mb-14 lg:flex-row lg:items-end">
          <div data-reveal="left">
            {/* Eyebrow */}
            <div className="mb-2.5 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
              <span className="h-[2px] w-7 bg-[#ca8a04] sm:w-9" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#ca8a04] sm:text-[11px] sm:tracking-[0.2em]">
                Our Initiatives & Impact
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[820px] text-2xl font-extrabold leading-[1.16] tracking-[-0.03em] text-[#0f172a] sm:text-5xl sm:leading-[1.12] sm:tracking-[-0.045em] lg:text-[60px]">
              Turning ideas into{" "}
              <br />
              <span className="text-[#ca8a04]">
                meaningful impact.
              </span>
            </h2>

            <p className="mt-2.5 max-w-md text-xs leading-relaxed text-[#64748b] sm:mt-4 sm:text-base">
              Focused initiatives creating practical, community-led growth.
            </p>
          </div>

          {/* View All Button */}
          <div data-reveal="right">
            <Link
              to={isHome ? "/activities" : "/team"}
              className="group inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-full border border-[#0073e5]/30 bg-white px-4 py-2 text-xs font-bold text-[#005bb8] shadow-sm transition-all duration-300 hover:border-[#0073e5] hover:bg-[#0073e5] hover:text-white hover:shadow-lg sm:gap-4 sm:px-6 sm:py-4 sm:text-sm"
            >
              {isHome ? "Explore All Activities" : "Meet Our Team"}
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0073e5]/10 transition-all duration-300 group-hover:bg-white/20 sm:h-8 sm:w-8">
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:rotate-45 sm:h-[17px] sm:w-[17px]"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Section Divider Line */}
        <hr className="mb-6 border-t border-[#e2e8f0] sm:mb-10" />

        {/* Initiatives Grid (Sharp Cards & Less Gap) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {initiatives.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                data-reveal
                style={{ transitionDelay: `${index * 95}ms` }}
              >
                <Link
                  to="/activities"
                  style={{ "--spotlight-color": "rgb(242 207 69 / 12%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                  // Sharp Cards (rounded-none) with Yellow Border on Hover (steady on hover)
                  className="group relative block h-full cursor-pointer overflow-hidden rounded-none border border-[#e2e8f0] bg-white shadow-sm transition-colors duration-500 hover:border-[#f2cf45] hover:shadow-[0_20px_40px_rgba(242,207,69,0.14)]"
                >
                {/* Image Section */}
                <div className="relative h-[165px] overflow-hidden sm:h-[260px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Image Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-80" />
                </div>

                {/* Content Section */}
                <div className="flex flex-col p-4 sm:p-6">
                  
                  {/* Icon & Title Row */}
                  <div className="mb-2.5 flex items-start gap-2.5 sm:mb-4 sm:gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-[#eef2f7] text-[#ca8a04] transition-colors duration-300 group-hover:bg-[#f2cf45] group-hover:text-[#0b1324] sm:h-10 sm:w-10">
                      <Icon size={17} strokeWidth={2} className="sm:h-5 sm:w-5" />
                    </div>
                    <h3 className="mt-0.5 text-base font-bold leading-snug tracking-tight text-[#0f172a] sm:mt-1 sm:text-lg">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-xs leading-relaxed text-[#64748b] sm:text-sm">
                    {item.description}
                  </p>

                  {/* Bottom Row */}
                  <div className="mt-4 flex items-center justify-between border-t border-[#eef2f7] pt-3 sm:mt-6 sm:pt-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#ca8a04]">
                      Our Work
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center bg-[#eef2f7] text-[#ca8a04] transition-all duration-300 group-hover:bg-[#f2cf45] group-hover:text-[#0f172a] sm:h-8 sm:w-8">
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
                      />
                    </span>
                  </div>
                </div>

                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA (Shown on dedicated Activities page only to keep Home concise) */}
        {!isHome && (
          <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-md border border-[#e2e8f0] bg-[#f1f5f9] px-6 py-6 sm:flex-row sm:px-8">
            <div>
              <h3 className="text-lg font-bold text-[#0f172a] sm:text-xl">
                Together, we can create lasting change.
              </h3>
              <p className="mt-1 text-sm text-[#64748b]">
                Be a part of our journey towards a stronger society.
              </p>
            </div>
            <Link
              to="/partner"
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#f2cf45] px-6 py-3 text-sm font-bold text-[#0b1324] transition-all duration-300 hover:bg-[#fde047] hover:shadow-lg"
            >
              Get Involved
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}