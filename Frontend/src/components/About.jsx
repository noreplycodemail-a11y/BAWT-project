import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import communityImage from "../../assets/image-3.jpeg";
import { BTN_SHIMMER_CLASS, OSCAR_BORDER_CLASS, SECTION_SEAM_CLASS, TILT_CARD_CLASS, handleSpotlightMove, resetSpotlightTilt } from "../utils/motion";

const coreValues = ["Empathy", "Integrity", "Collaboration"];

export default function About() {
  return (
    <section className={`${SECTION_SEAM_CLASS} relative scroll-mt-20 overflow-hidden border-t-2 border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`} id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-7 md:grid-cols-2 md:gap-14 lg:gap-20">
        <div>
          <p
            className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.15em] text-[#0073e5] sm:mb-4 sm:text-xs"
            data-reveal="left"
          >
            <span className="h-0.5 w-6 bg-[#ca8a04] sm:w-7" data-reveal="line"></span>
            About our trust
          </p>
          <h2
            className="text-2xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-5xl lg:text-6xl"
            data-reveal="left"
            style={{ transitionDelay: "70ms" }}
          >
            A better future,<br />built together.
          </h2>
          <p
            className="mt-3 max-w-xl text-xs leading-relaxed text-[#475569] sm:mt-5 sm:text-lg"
            data-reveal="left"
            style={{ transitionDelay: "130ms" }}
          >
            Uniting compassion, expertise, and local partnerships for community-shaped social impact.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-[#334155] sm:mt-7 sm:gap-2.5 sm:text-sm">
            {coreValues.map((value, index) => (
              <div
                key={value}
                data-reveal="scale"
                style={{ transitionDelay: `${180 + index * 70}ms` }}
              >
                <span className="inline-block cursor-default rounded-full border border-[#cbd5e1] bg-[#ffffff] px-3 py-1 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#ca8a04] hover:bg-[#f8fafc] hover:shadow-md sm:px-4 sm:py-2">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <div
            className="mt-5 border-t border-[#e2e8f0] pt-4 sm:mt-8 sm:pt-5"
            data-reveal
            style={{ transitionDelay: "280ms" }}
          >
            <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#0073e5] sm:text-[11px]">Registered trust · 2023</p>
            <p className="mt-1 text-[11px] text-[#64748b] sm:text-xs">Reg. No. 136/2023 · NGO Darpan ID: UP/2025/0623357</p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-5 sm:gap-3">
              <Link
                to="/about"
                className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f2cf45] px-4 py-2 text-[11px] font-bold text-[#0b1324] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fde047] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs`}
              >
                Read Our Full Story
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1 sm:h-3.5 sm:w-3.5" />
              </Link>
              <a
                href="/BAWT-Company-Profile.pdf"
                download="BAWT-Company-Profile.pdf"
                className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#0073e5]/30 bg-[#eef6fe] px-4 py-2 text-[11px] font-bold text-[#005bb8] transition-all duration-300 hover:border-[#0073e5] hover:bg-[#dcecfc] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-xs"
              >
                <Download size={13} className="transition-transform duration-300 group-hover:translate-y-0.5 sm:h-3.5 sm:w-3.5" />
                Trust Profile (PDF)
              </a>
            </div>
          </div>
        </div>

        <div
          className="group relative"
          data-reveal="right"
          style={{ transitionDelay: "120ms" }}
        >
          <div data-reveal="image">
            <div
              className={`${TILT_CARD_CLASS} relative overflow-hidden rounded-md shadow-xl`}
              onPointerMove={(e) => handleSpotlightMove(e, 4)}
              onPointerLeave={resetSpotlightTilt}
            >
              <img
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                src={communityImage}
                alt="Community participants and trainers at a trust event"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#111c33]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
            </div>
          </div>

          <div className="absolute -bottom-3 left-3 z-10 max-w-[220px] rounded-md bg-gradient-to-br from-[#ca8a04] to-[#111c33] px-3.5 py-2.5 text-white shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:shadow-[0_18px_36px_rgb(15,23,42,0.28)] sm:-bottom-5 sm:left-8 sm:max-w-[260px] sm:px-5 sm:py-4">
            <p className="text-xs font-bold sm:text-sm">Community at the centre</p>
            <p className="mt-0.5 text-[11px] leading-snug sm:mt-1 sm:text-xs sm:leading-relaxed">Lasting progress, shaped and owned locally.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
