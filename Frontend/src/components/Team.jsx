import { Link } from "react-router-dom";
import { ArrowRight, Users } from "lucide-react";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import workshopImage from "../../assets/image-3.jpeg";
import womenImage from "../../assets/image-5.jpeg";
import meetingImage from "../../assets/image-6.jpeg";
import {
  BTN_SHIMMER_CLASS,
  SECTION_SEAM_CLASS,
  SPOTLIGHT_CARD_CLASS,
  TILT_CARD_CLASS,
  handleSpotlightMove,
  resetSpotlightTilt,
} from "../utils/motion";

const experts = [
  {
    name: "Seema Parveen",
    role: "Economist, Educator, Nutrition Trainer & Career Ideas Designer",
  },
  {
    name: "Aksa Nasir",
    role: "Young IT Entrepreneur, Software Developer & Growth, E-Marketing Specialist for Agri-Businesses",
  },
  {
    name: "Dr. Subhasis Bhattacharjya",
    role: "M.Sc. (Ag), Ph.D. Agronomy; Retd. General Manager, State Bank of India",
  },
  {
    name: "J.P. Singh",
    role: "PG in Agriculture, Senior Agri-Journalist for TV Today; 25+ years experience",
  },
];

const gallery = [
  { src: workshopImage, alt: "Community members attending a training programme", label: "Community Training" },
  { src: womenImage, alt: "Women participating in a welfare programme", label: "Women Empowerment" },
  { src: meetingImage, alt: "Trust members discussing programme plans", label: "Strategy & Mentorship" },
];

export default function Team() {
  return (
    <section className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-12 sm:px-6 sm:py-18 md:py-24`} id="team">
      <div className="mx-auto max-w-7xl">
        {/* Top Section: Header & Logo */}
        <div className="mb-6 flex flex-col-reverse items-start justify-between gap-3 md:mb-12 md:gap-6 lg:flex-row lg:items-end">
          <div data-reveal="left">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
              <Users size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
              <span>Leadership &amp; Expertise</span>
            </p>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:text-5xl">
              Meet the <span className="text-[#8f7239]">Visionaries.</span>
            </h2>
          </div>
          <img
            className="h-12 w-auto object-contain opacity-85 mix-blend-multiply transition-transform duration-500 hover:scale-105 sm:h-16 md:h-24 lg:h-28"
            src={bawtLogo}
            alt="Brothers and Associates Welfare Trust"
            data-reveal="scale"
          />
        </div>

        {/* Chief Trustee Highlight (Floating Rounded Slate Showcase Card) */}
        <div
          className={`${SPOTLIGHT_CARD_CLASS} relative mb-7 overflow-hidden rounded-[22px] border border-white/10 bg-[#0f172a] p-5 shadow-[0_22px_50px_rgba(15,23,42,0.12)] sm:rounded-[30px] md:mb-14 md:p-10`}
          data-reveal="scale"
          style={{ "--spotlight-color": "rgb(200 173 114 / 10%)" }}
          onPointerMove={(e) => handleSpotlightMove(e)}
        >
          <div className="relative z-10 grid gap-3 md:grid-cols-[auto_1fr] md:items-center md:gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#c8ad72]/35 bg-[#c8ad72]/12 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#e5d3a7] sm:px-4 sm:py-2 sm:text-xs">
              Chief Trustee &amp; Treasurer
            </div>
            <div>
              <h3 className="text-xl font-bold text-white sm:text-3xl">Asif Riaz</h3>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-300 sm:mt-2 sm:text-base md:max-w-3xl">
                Plant Pathologist, Experts in Agri &amp; Rural Marketing Digital
                Empowerment of Farming Communities
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-8 md:mb-14">
          <h3 className="mb-4 text-lg font-bold tracking-tight text-[#0f172a] md:mb-7 md:text-2xl" data-reveal="left">
            A Team of Experts with Proven Experience
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-5">
            {experts.map((expert, index) => (
              <div
                key={expert.name}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <article
                  className={`${SPOTLIGHT_CARD_CLASS} ${TILT_CARD_CLASS} group relative h-full overflow-hidden rounded-2xl border border-[#e2e8f0]/90 bg-white p-4 shadow-[0_6px_18px_rgba(15,23,42,0.03)] transition-all duration-300 sm:rounded-3xl sm:p-5 md:p-7 md:hover:-translate-y-1 md:hover:border-[#cbd5e1] md:hover:shadow-[0_18px_38px_rgba(15,23,42,0.07)]`}
                  style={{ "--spotlight-color": "rgb(143 114 57 / 8%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e, 4)}
                  onPointerLeave={resetSpotlightTilt}
                >
                <div className="relative z-10 flex h-full flex-col justify-between gap-2.5 md:gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2 md:block">
                      <h4 className="text-sm font-bold leading-snug text-[#0f172a] transition-colors duration-300 group-hover:text-[#8f7239] md:pr-14 md:text-xl">
                        {expert.name}
                      </h4>
                      <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[11px] font-bold tracking-wider text-[#8f7239] ring-1 ring-[#e2e8f0] md:pointer-events-none md:absolute md:right-5 md:top-5 md:rounded-none md:bg-transparent md:p-0 md:text-5xl md:font-black md:text-[#0f172a]/[0.06] md:ring-0 md:transition-colors md:duration-300 md:group-hover:text-[#8f7239]/25">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-2 h-0.5 w-8 rounded-full bg-[#8f7239] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-16 md:mt-3"></div>
                  </div>
                  <p className="text-xs leading-relaxed text-[#475569] md:text-sm">
                    {expert.role}
                  </p>
                </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Paragraph & Rounded Gallery Bento Section */}
        <div className="grid gap-7 lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Left Text Content */}
          <div data-reveal="left" className="flex flex-col justify-center">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
              <span>Specialist Consortium</span>
            </p>
            <h3 className="mt-3 text-xl font-bold leading-snug text-[#0f172a] sm:mt-4 sm:text-3xl">
              Domain experts guiding real grassroots outcomes.
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              Scholars, corporate leaders, and field specialists mentoring farmers, youth, and women.
            </p>

            {/* Clean Action Row */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:mt-7">
              <Link
                to="/team"
                className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm`}
              >
                Meet Full Team
                <ArrowRight size={15} className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right Framed Rounded Gallery */}
          <div className="grid h-[240px] grid-cols-2 grid-rows-2 gap-3 sm:h-[460px] sm:gap-4">
            {/* Big Image Top Left */}
            <div
              className="group relative row-span-2 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.06)] sm:rounded-[26px]"
              data-reveal="image"
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl sm:rounded-[20px]">
                <img
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  src={gallery[0].src}
                  alt={gallery[0].alt}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
                <span className="pointer-events-none absolute bottom-3 left-3 z-10 translate-y-2 rounded-full bg-[#0f172a]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {gallery[0].label}
                </span>
              </div>
            </div>

            {/* Top Right Image */}
            <div
              className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.06)] sm:rounded-[26px]"
              data-reveal="image"
              style={{ transitionDelay: "110ms" }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl sm:rounded-[20px]">
                <img
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  src={gallery[1].src}
                  alt={gallery[1].alt}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 translate-y-2 rounded-full bg-[#0f172a]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {gallery[1].label}
                </span>
              </div>
            </div>

            {/* Bottom Right Image */}
            <div
              className="group relative overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-1.5 shadow-[0_12px_28px_rgba(15,23,42,0.06)] sm:rounded-[26px]"
              data-reveal="image"
              style={{ transitionDelay: "200ms" }}
            >
              <div className="relative h-full w-full overflow-hidden rounded-xl sm:rounded-[20px]">
                <img
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  src={gallery[2].src}
                  alt={gallery[2].alt}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
                <span className="pointer-events-none absolute bottom-2.5 left-2.5 z-10 translate-y-2 rounded-full bg-[#0f172a]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {gallery[2].label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
