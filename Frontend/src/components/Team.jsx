import { Link } from "react-router-dom";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import workshopImage from "../../assets/image-3.jpeg";
import womenImage from "../../assets/image-5.jpeg";
import meetingImage from "../../assets/image-6.jpeg";
import {
  BTN_SHIMMER_CLASS,
  OSCAR_BORDER_CLASS,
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
    <section className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t-2 border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`} id="team">
      <div className="mx-auto max-w-7xl">
        {/* Top Section: Header & Logo */}
        <div className="mb-5 flex flex-col-reverse items-start justify-between gap-2.5 md:mb-12 md:gap-6 lg:flex-row lg:items-end">
          <div data-reveal="left">
            <div className="mb-2 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
              <span className="h-0.5 w-7 bg-[#ca8a04] sm:w-10" data-reveal="line"></span>
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#ca8a04] sm:text-xs">
                Leadership & expertise
              </p>
            </div>
            <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl">
              Meet the <span className="text-[#ca8a04]">Visionaries.</span>
            </h2>
          </div>
          <img
            className="h-12 w-auto object-contain opacity-85 mix-blend-multiply transition-transform duration-500 hover:scale-105 sm:h-16 md:h-24 lg:h-32"
            src={bawtLogo}
            alt="Brothers and Associates Welfare Trust"
            data-reveal="scale"
          />
        </div>

        {/* Chief Trustee Highlight (Premium Dark Card) */}
        <div
          className={`${SPOTLIGHT_CARD_CLASS} relative mb-6 overflow-hidden rounded-lg bg-[#111c33] p-4 shadow-lg md:mb-16 md:p-12 md:shadow-2xl`}
          data-reveal="scale"
          style={{ "--spotlight-color": "rgb(242 207 69 / 14%)" }}
          onPointerMove={(e) => handleSpotlightMove(e)}
        >
          <div className="animate-[orb-drift_14s_ease-in-out_infinite] pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#f2cf45]/14 blur-3xl"></div>
          <div className="animate-[orb-drift_20s_ease-in-out_infinite_reverse] pointer-events-none absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-[#f2cf45]/25 blur-2xl"></div>

          <div className="relative z-10 grid gap-3 md:grid-cols-[auto_1fr] md:items-center md:gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f2cf45] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#0b1324] shadow-sm sm:px-4 sm:py-2 sm:text-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0b1324] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0b1324]"></span>
              </span>
              Chief Trustee & Treasurer
            </div>
            <div>
              <h3 className="text-xl font-bold text-white sm:text-4xl">Asif Riaz</h3>
              <p className="mt-1 text-xs font-medium leading-relaxed text-[#cbd5e1] sm:mt-2 sm:text-base md:max-w-3xl">
                Plant Pathologist, Experts in Agri & Rural Marketing Digital
                Empowerment of Farming Communities
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-7 md:mb-16">
          <h3 className="mb-3 text-lg font-bold tracking-tight text-[#0f172a] md:mb-8 md:text-3xl" data-reveal="left">
            A Team of Experts with Proven Experience
          </h3>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:gap-5">
            {experts.map((expert, index) => (
              <div
                key={expert.name}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <article
                  className={`${SPOTLIGHT_CARD_CLASS} ${TILT_CARD_CLASS} group relative h-full overflow-hidden rounded-md border border-[#e2e8f0] bg-[#f8fafc] p-3.5 sm:p-5 md:p-8 md:hover:-translate-y-1.5 md:hover:border-[#0073e5]/35 md:hover:bg-white md:hover:shadow-[0_20px_42px_rgb(15,23,42,0.1)]`}
                  style={{ "--spotlight-color": "rgb(242 207 69 / 12%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e, 4)}
                  onPointerLeave={resetSpotlightTilt}
                >
                {/* Clean inline number on phone, large subtle watermark on desktop */}
                <div className="relative z-10 flex h-full flex-col justify-between gap-2.5 md:gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-2 md:block">
                      <h4 className="text-sm font-bold leading-snug text-[#0f172a] transition-colors duration-300 group-hover:text-[#ca8a04] md:pr-14 md:text-xl">
                        {expert.name}
                      </h4>
                      <span className="shrink-0 rounded bg-[#fefce8] px-1.5 py-0.5 text-[11px] font-extrabold tracking-wider text-[#ca8a04] ring-1 ring-[#ca8a04]/25 md:pointer-events-none md:absolute md:right-4 md:top-4 md:rounded-none md:bg-transparent md:p-0 md:text-6xl md:font-black md:text-[#ca8a04]/15 md:ring-0 md:transition-all md:duration-500 md:group-hover:-translate-y-1.5 md:group-hover:scale-105 md:group-hover:text-[#ca8a04]/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-2 h-1 w-8 rounded-full bg-[#ca8a04] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20 md:mt-3"></div>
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

        {/* Paragraph & Gallery Section */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10">
          {/* Left Text Content */}
          <div data-reveal="left" className="flex flex-col justify-center">
            <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#0073e5] sm:text-xs">
              Specialist Consortium
            </p>
            <h3 className="mt-1.5 text-xl font-bold leading-snug text-[#0f172a] sm:mt-2 sm:text-3xl">
              Domain experts guiding real grassroots outcomes.
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              Scholars, corporate leaders, and field specialists mentoring farmers, youth, and women.
            </p>

            {/* Clean Action Row */}
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6">
              <Link
                to="/team"
                className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2cf45] px-5 py-2.5 text-xs font-bold text-[#0b1324] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fde047] hover:shadow-[0_12px_28px_rgb(242,207,69,0.28)] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm`}
              >
                Meet Full Team
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>

          {/* Right Gallery (Bento Grid Style with Cinematic Image Reveal & Oscar Borders) */}
          <div className="grid h-[230px] grid-cols-2 grid-rows-2 gap-2.5 sm:h-[500px] sm:gap-4">
            {/* Big Image Top Left */}
            <div
              className="group relative row-span-2 overflow-hidden rounded-md border-4 border-white shadow-lg"
              data-reveal="image"
            >
              <img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                src={gallery[0].src}
                alt={gallery[0].alt}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111c33]/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
              <span className="pointer-events-none absolute bottom-4 left-4 z-10 translate-y-2 rounded-full bg-[#f2cf45] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b1324] opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {gallery[0].label}
              </span>
            </div>

            {/* Top Right Image */}
            <div
              className="group relative overflow-hidden rounded-md border-4 border-white shadow-lg"
              data-reveal="image"
              style={{ transitionDelay: "110ms" }}
            >
              <img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                src={gallery[1].src}
                alt={gallery[1].alt}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111c33]/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 translate-y-2 rounded-full bg-[#f2cf45] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b1324] opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {gallery[1].label}
              </span>
            </div>

            {/* Bottom Right Image */}
            <div
              className="group relative overflow-hidden rounded-md border-4 border-white shadow-lg"
              data-reveal="image"
              style={{ transitionDelay: "200ms" }}
            >
              <img
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                src={gallery[2].src}
                alt={gallery[2].alt}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111c33]/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 translate-y-2 rounded-full bg-[#f2cf45] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b1324] opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {gallery[2].label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
