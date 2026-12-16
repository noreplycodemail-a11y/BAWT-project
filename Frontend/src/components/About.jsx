import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import communityImage from "../../assets/image-3.jpeg";
import { BTN_SHIMMER_CLASS, OSCAR_BORDER_CLASS, TILT_CARD_CLASS, handleSpotlightMove, resetSpotlightTilt } from "../utils/motion";

const coreValues = ["Empathy", "Integrity", "Collaboration"];

export default function About() {
  return (
    <section className="relative scroll-mt-20 overflow-hidden bg-white px-5 py-16 md:py-24" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <div>
          <p
            className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8b6a2c]"
            data-reveal="left"
          >
            <span className="h-0.5 w-7 bg-[#e6bd4b]" data-reveal="line"></span>
            About our trust
          </p>
          <h2
            className="text-4xl font-bold leading-tight tracking-tight text-[#263b32] sm:text-5xl lg:text-6xl"
            data-reveal="left"
            style={{ transitionDelay: "70ms" }}
          >
            A better future,<br />built together.
          </h2>
          <p
            className="mt-5 max-w-xl text-base leading-relaxed text-[#5d6259] sm:text-lg"
            data-reveal="left"
            style={{ transitionDelay: "130ms" }}
          >
            At Brothers & Associates, we bring resources, compassion and expertise together to create lasting social impact. Our work is grounded in empathy, integrity and collaboration—and shaped by the communities we serve.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5 text-sm font-semibold text-[#46584b]">
            {coreValues.map((value, index) => (
              <div
                key={value}
                data-reveal="scale"
                style={{ transitionDelay: `${180 + index * 70}ms` }}
              >
                <span className="inline-block cursor-default rounded-full border border-[#d9cdb6] bg-[#fffaf1] px-4 py-2 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#e6bd4b] hover:bg-[#fef6e4] hover:shadow-md">
                  {value}
                </span>
              </div>
            ))}
          </div>
          <div
            className="mt-8 border-t border-[#e3e9e4] pt-5"
            data-reveal
            style={{ transitionDelay: "280ms" }}
          >
            <p className="text-[11px] font-bold uppercase tracking-[.13em] text-[#8b6a2c]">Registered trust · 2023</p>
            <p className="mt-1 text-xs text-[#73766d]">Reg. No. 136/2023 · NGO Darpan ID: UP/2025/0623357</p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to="/about"
                className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#073f2b] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#176f4e]`}
              >
                Read Our Full Story
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="/BAWT-Company-Profile.pdf"
                download="BAWT-Company-Profile.pdf"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#176f4e]/25 bg-[#f4f9f5] px-5 py-2.5 text-xs font-bold text-[#176f4e] transition-all duration-300 hover:border-[#176f4e] hover:bg-[#e7f3ea]"
              >
                <Download size={14} className="transition-transform duration-300 group-hover:translate-y-0.5" />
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
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#073f2b]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
              <div className={OSCAR_BORDER_CLASS}></div>
            </div>
          </div>

          <div className="absolute -bottom-5 left-4 z-10 max-w-[260px] rounded-md bg-[#e6bd4b] px-5 py-4 text-[#263b32] shadow-lg transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:shadow-[0_18px_36px_rgb(18,57,45,0.2)] sm:left-8">
            <p className="text-sm font-bold">Community at the centre</p>
            <p className="mt-1 text-xs leading-relaxed">Lasting progress, shaped and owned locally.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
