import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Building2, Download, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import {
  BTN_SHIMMER_CLASS,
  SECTION_SEAM_CLASS,
  SPOTLIGHT_CARD_CLASS,
  TILT_CARD_CLASS,
  handleSpotlightMove,
  resetSpotlightTilt,
} from "../utils/motion";

const coreValues = ["Empathy", "Integrity", "Collaboration"];

const trustCredentials = [
  {
    step: "01",
    title: "Registered Public Trust",
    detail: "Deed Reg. No. 136/2023 · Lucknow, UP",
    icon: Building2,
  },
  {
    step: "02",
    title: "NITI Aayog NGO Darpan",
    detail: "Verified ID: UP/2025/0623357",
    icon: BadgeCheck,
  },
  {
    step: "03",
    title: "Participatory Execution",
    detail: "Co-designed with FPOs, SHGs & local cohorts",
    icon: Users,
  },
];

export default function About() {
  return (
    <section
      className={`${SECTION_SEAM_CLASS} relative scroll-mt-20 overflow-hidden border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-12 sm:px-6 sm:py-18 md:py-24`}
      id="about"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-2 md:gap-14 lg:gap-20">
        {/* Left Zone: Minimal Corporate Narrative */}
        <div className="min-w-0">
          <p
            className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155] shadow-2xs"
            data-reveal="left"
          >
            <HeartHandshake size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
            <span>About Our Trust</span>
          </p>
          <h2
            className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:mt-5 sm:text-5xl lg:text-[3.15rem]"
            data-reveal="left"
            style={{ transitionDelay: "70ms" }}
          >
            A better future,<br />
            <span className="text-[#8f7239]">built together.</span>
          </h2>
          <p
            className="mt-3 max-w-xl text-xs leading-relaxed text-[#475569] sm:mt-5 sm:text-[17px]"
            data-reveal="left"
            style={{ transitionDelay: "130ms" }}
          >
            Uniting compassion, expertise, and local partnerships for community-shaped social impact.
          </p>

          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-[#334155] sm:mt-7 sm:gap-2.5 sm:text-sm">
            {coreValues.map((value, index) => (
              <div
                key={value}
                data-reveal="scale"
                style={{ transitionDelay: `${180 + index * 70}ms` }}
              >
                <span className="inline-block cursor-default rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0f172a] hover:bg-[#f8fafc] sm:px-4 sm:py-2">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div
            className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8"
            data-reveal
            style={{ transitionDelay: "260ms" }}
          >
            <Link
              to="/about"
              className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(15,23,42,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:px-7 sm:py-3.5 sm:text-sm`}
            >
              Read Our Full Story
              <ArrowRight size={14} className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <a
              href="/BAWT-Company-Profile.pdf"
              download="BAWT-Company-Profile.pdf"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-5 py-3 text-xs font-semibold text-[#0f172a] shadow-2xs transition-all duration-300 hover:border-[#0f172a] hover:bg-[#f8fafc] sm:px-6 sm:py-3.5 sm:text-sm"
            >
              <Download size={14} className="text-[#8f7239] transition-transform duration-300 group-hover:translate-y-0.5" />
              Trust Profile (PDF)
            </a>
          </div>
        </div>

        {/* Right Zone: Clean Institutional Architecture Card (No Busy Photo Clutter) */}
        <div
          className="relative min-w-0"
          data-reveal="right"
          style={{ transitionDelay: "120ms" }}
        >
          <div
            className={`${SPOTLIGHT_CARD_CLASS} ${TILT_CARD_CLASS} relative overflow-hidden rounded-xl border border-[#e2e8f0]/90 bg-white p-3.5 shadow-[0_24px_60px_rgba(15,23,42,0.08)] sm:p-6`}
            style={{ "--spotlight-color": "rgb(143 114 57 / 7%)" }}
            onPointerMove={(e) => handleSpotlightMove(e, 3)}
            onPointerLeave={resetSpotlightTilt}
          >
            {/* Dark Executive Mandate Card */}
            <div className="relative overflow-hidden rounded-lg bg-[#0f172a] p-4 text-white sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#d6be8a] sm:text-[11px]">
                  <ShieldCheck size={14} className="shrink-0" aria-hidden="true" />
                  Governance &amp; Mandate
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-300">
                  Est. 2023
                </span>
              </div>
              <p className="mt-4 text-lg font-bold leading-snug tracking-tight text-white sm:text-[1.45rem]">
                Community at the centre —{" "}
                <span className="text-[#d6be8a]">lasting progress, shaped and owned locally.</span>
              </p>
            </div>

            {/* Clean Credential Steps */}
            <div className="mt-4 space-y-2.5 sm:mt-5 sm:space-y-3">
              {trustCredentials.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    data-reveal="scale"
                    style={{ transitionDelay: `${160 + idx * 70}ms` }}
                  >
                    <div className="group flex items-center gap-3 rounded-lg border border-[#e2e8f0]/80 bg-[#f6f5f1] px-3 py-3 transition-all duration-300 hover:border-[#cbd5e1] hover:bg-white hover:shadow-[0_10px_24px_rgba(15,23,42,0.05)] sm:gap-3.5 sm:px-5 sm:py-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#e2e8f0] bg-white text-[#0f172a] transition-colors duration-300 group-hover:border-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-[#d6be8a] sm:h-11 sm:w-11">
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-[#0f172a] sm:text-sm">{item.title}</p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#64748b] sm:text-xs">{item.detail}</p>
                      </div>
                      <span className="shrink-0 text-xs font-bold tracking-wider text-[#94a3b8] transition-colors duration-300 group-hover:text-[#8f7239]">
                        {item.step}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
