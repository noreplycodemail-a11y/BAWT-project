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
    <section className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t border-[#dfe9e1] bg-[#f2f7f3] px-5 py-16 md:py-24`} id="team">
      <div className="mx-auto max-w-7xl">
        {/* Top Section: Header & Logo */}
        <div className="mb-6 flex flex-col-reverse items-start justify-between gap-3 md:mb-12 md:gap-6 lg:flex-row lg:items-end">
          <div data-reveal="left">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#f2cf45]" data-reveal="line"></span>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#176f4e]">
                Leadership & expertise
              </p>
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl">
              Meet the <span className="text-[#176f4e]">Visionaries.</span>
            </h2>
          </div>
          <img
            className="h-16 w-auto object-contain opacity-85 mix-blend-multiply transition-transform duration-500 hover:scale-105 md:h-24 lg:h-32"
            src={bawtLogo}
            alt="Brothers and Associates Welfare Trust"
            data-reveal="scale"
          />
        </div>

        {/* Chief Trustee Highlight (Premium Dark Card) */}
        <div
          className={`${SPOTLIGHT_CARD_CLASS} relative mb-8 overflow-hidden rounded-lg bg-[#073f2b] p-5 shadow-lg md:mb-16 md:p-12 md:shadow-2xl`}
          data-reveal="scale"
          style={{ "--spotlight-color": "rgb(242 207 69 / 14%)" }}
          onPointerMove={(e) => handleSpotlightMove(e)}
        >
          <div className="animate-[orb-drift_14s_ease-in-out_infinite] pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#f2cf45]/12 blur-3xl"></div>
          <div className="animate-[orb-drift_20s_ease-in-out_infinite_reverse] pointer-events-none absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-[#176f4e]/55 blur-2xl"></div>

          <div className="relative z-10 grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f2cf45] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#073f2b] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#073f2b] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#073f2b]"></span>
              </span>
              Chief Trustee & Treasurer
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-4xl">Asif Riaz</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#a4c9b3] sm:text-base md:max-w-3xl">
                Plant Pathologist, Experts in Agri & Rural Marketing Digital
                Empowerment of Farming Communities
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-8 md:mb-16">
          <h3 className="mb-4 text-xl font-bold tracking-tight text-[#12392d] md:mb-8 md:text-3xl" data-reveal="left">
            A Team of Experts with Proven Experience
          </h3>
          <div className="grid grid-cols-2 gap-2 md:gap-5">
            {experts.map((expert, index) => (
              <div
                key={expert.name}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <article
                  className={`${SPOTLIGHT_CARD_CLASS} ${TILT_CARD_CLASS} group relative h-full overflow-hidden rounded-md border border-[#e3ece5] bg-white p-3 md:p-8 md:hover:-translate-y-1.5 md:hover:border-[#176f4e]/35 md:hover:shadow-[0_20px_42px_rgb(7,63,43,0.1)]`}
                  style={{ "--spotlight-color": "rgb(23 111 78 / 10%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e, 4)}
                  onPointerLeave={resetSpotlightTilt}
                >
                {/* Number Background Fixed */}
                <span className="pointer-events-none absolute right-4 top-4 text-6xl font-black text-[#176f4e]/10 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:scale-105 group-hover:text-[#176f4e]/25">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10 flex h-full flex-col justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold leading-tight text-[#12392d] transition-colors duration-300 group-hover:text-[#176f4e] md:text-xl">
                      {expert.name}
                    </h4>
                    <div className="mt-3 h-1 w-8 rounded-full bg-[#f2cf45] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-20"></div>
                  </div>
                  <p className="line-clamp-3 text-[11px] leading-relaxed text-[#596a60] md:line-clamp-none md:text-sm">
                    {expert.role}
                  </p>
                </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Paragraph & Gallery Section */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Left Text Content */}
          <div data-reveal="left" className="flex flex-col justify-center">
            <p className="text-base leading-relaxed text-[#40564b]">
              Our trust is backed by an elite consortium of domain experts drawn from
              prestigious academic institutions, corporate leadership circles,
              top-tier government bodies, and seasoned retired professionals. This
              diverse pool is strategically tailored to deliver high-impact training,
              workshops, and mentorship.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#40564b]">
              By equipping farmers, youth, and women with specialised skills, we drive the scalable, self-sustaining models needed for long-term business sustainability.
            </p>

            <div className="mt-10 border-t border-[#cfdfd3] pt-8">
              <h3 className="text-3xl font-bold leading-tight text-[#12392d] sm:text-4xl">
                Let&apos;s create change that communities can own.
              </h3>

              {/* Premium Button Upgrade */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/partner"
                  className={`${BTN_SHIMMER_CLASS} group relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full bg-[#073f2b] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#176f4e] hover:shadow-[0_12px_32px_rgb(7,63,43,0.3)]`}
                >
                  <span className="absolute inset-0 flex h-full w-full -translate-x-full items-center justify-center bg-[#f2cf45] text-[#073f2b] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0">
                    Let&apos;s Connect ↗
                  </span>
                  <span className="relative flex items-center gap-2 transition-colors duration-300 group-hover:text-transparent">
                    Partner with us <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                  </span>
                </Link>

                <Link
                  to="/team"
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#176f4e]/25 bg-white px-6 py-4 text-sm font-bold text-[#176f4e] shadow-2xs transition-all duration-300 hover:border-[#176f4e] hover:bg-[#176f4e] hover:text-white"
                >
                  Meet Full Team
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Gallery (Bento Grid Style with Cinematic Image Reveal & Oscar Borders) */}
          <div className="grid h-[400px] grid-cols-2 grid-rows-2 gap-4 sm:h-[500px]">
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073f2b]/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
              <span className="pointer-events-none absolute bottom-4 left-4 z-10 translate-y-2 rounded-full bg-[#f2cf45] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#073f2b] opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073f2b]/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 translate-y-2 rounded-full bg-[#f2cf45] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#073f2b] opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#073f2b]/65 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
              <span className="pointer-events-none absolute bottom-3 left-3 z-10 translate-y-2 rounded-full bg-[#f2cf45] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#073f2b] opacity-0 shadow transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {gallery[2].label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
