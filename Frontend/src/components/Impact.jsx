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
      "Building knowledge, strengthening agricultural skills and creating better opportunities for farmers.",
    icon: Leaf,
  },
  {
    image: communityImage,
    title: "Community Skills & Livelihoods",
    description:
      "Empowering communities through practical skills, sustainable livelihoods and local participation.",
    icon: Users,
  },
  {
    image: workshopImage,
    title: "Expert-led Workshops",
    description:
      "Connecting people with expert guidance, knowledge and opportunities for meaningful growth.",
    icon: GraduationCap,
  },
];

export default function Impact() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <section
      id="impact"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#dce8de] bg-white px-5 py-16 text-[#12392D] md:py-24`}
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#DDEBD7]/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#E6EEDB]/60 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-10 flex flex-col justify-between gap-8 lg:mb-14 lg:flex-row lg:items-end">
          <div data-reveal="left">
            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#E8BD28]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#176F4E]">
                Our Initiatives & Impact
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-[820px] text-[1.75rem] font-extrabold leading-[1.16] tracking-[-0.03em] text-[#12392D] sm:text-5xl sm:leading-[1.12] sm:tracking-[-0.045em] lg:text-[60px]">
              Turning ideas into{" "}
              <br />
              <span className="text-[#178052]">
                meaningful impact.
              </span>
            </h2>

            <p className="mt-5 max-w-[540px] text-sm leading-7 text-[#68766D] sm:text-base">
              Discover how we work with communities, create opportunities
              and bring sustainable change through meaningful initiatives.
            </p>
          </div>

          {/* View All Button */}
          <div data-reveal="right">
            <Link
              to={isHome ? "/activities" : "/team"}
              className="group inline-flex w-fit cursor-pointer items-center gap-4 rounded-full border border-[#176F4E]/25 bg-white px-6 py-4 text-sm font-bold text-[#176F4E] shadow-sm transition-all duration-300 hover:border-[#176F4E] hover:bg-[#176F4E] hover:text-white hover:shadow-lg"
            >
              {isHome ? "Explore All Activities" : "Meet Our Team"}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#176F4E]/10 transition-all duration-300 group-hover:bg-white/20">
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Section Divider Line */}
        <hr className="mb-10 border-t border-[#DCE7D9]" />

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
                  className="group relative block h-full cursor-pointer overflow-hidden rounded-none border border-[#E5EAE0] bg-white shadow-sm transition-colors duration-500 hover:border-[#f2cf45] hover:shadow-[0_20px_40px_rgba(242,207,69,0.12)]"
                >
                {/* Image Section */}
                <div className="relative h-[240px] overflow-hidden sm:h-[260px]">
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
                <div className="flex flex-col p-5 sm:p-6">
                  
                  {/* Icon & Title Row */}
                  <div className="mb-4 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#EAF2E9] text-[#176F4E] transition-colors duration-300 group-hover:bg-[#176F4E] group-hover:text-white">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-bold leading-snug tracking-tight text-[#12392D] mt-1">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#718077]">
                    {item.description}
                  </p>

                  {/* Bottom Row */}
                  <div className="mt-6 flex items-center justify-between border-t border-[#EAEFE9] pt-4">
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#176F4E]">
                      Our Work
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center bg-[#EAF2E9] text-[#176F4E] transition-all duration-300 group-hover:bg-[#f2cf45] group-hover:text-[#12392D]">
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </div>

                </Link>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-md border border-[#DCE7D9] bg-[#f4f8f5] px-6 py-6 sm:flex-row sm:px-8">
          <div>
            <h3 className="text-lg font-bold text-[#12392D] sm:text-xl">
              Together, we can create lasting change.
            </h3>
            <p className="mt-1 text-sm text-[#78847A]">
              Be a part of our journey towards a stronger society.
            </p>
          </div>
          <Link
            to="/partner"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2 bg-[#073F2D] px-6 py-3 text-sm font-bold text-white transition-all duration-300 hover:bg-[#176F4E] hover:shadow-lg"
          >
            Get Involved
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>

      </div>
    </section>
  );
}