import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Award,
  Compass,
  GraduationCap,
  HeartPulse,
  Layers,
  ShieldCheck,
  Sprout,
  TreePine,
} from "lucide-react";
import stripBgImage from "../../assets/image-3.jpeg";
import { SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, handleSpotlightMove, useCountUp } from "../utils/motion";
import { useHomeGsapSection } from "../utils/gsapHome";

const trustPillars = [
  {
    title: "Farmer & Rural Support",
    description: "Agronomy & market advisory for farmers.",
    to: "/activities/agriculture",
    icon: Sprout,
  },
  {
    title: "Environment & Ecology",
    description: "Plantation, water care & climate action.",
    to: "/activities/environment",
    icon: TreePine,
  },
  {
    title: "Education & Skill Growth",
    description: "Youth skills, career clarity & digital tools.",
    to: "/activities/education",
    icon: GraduationCap,
  },
  {
    title: "Health & Social Welfare",
    description: "Nutrition, wellness & family care.",
    to: "/activities/healthcare",
    icon: HeartPulse,
  },
];

function StatItem({ target, suffix = "", label, sublabel, icon: Icon }) {
  const { ref, value } = useCountUp(target, 1200);

  return (
    <div
      ref={ref}
      className="group relative flex flex-col items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] px-3 py-5 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8ad72]/40 hover:bg-white/[0.07] sm:px-5 sm:py-6"
    >
      <span className="mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] text-[#d6be8a] ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105 sm:mb-3 sm:h-11 sm:w-11">
        <Icon size={18} strokeWidth={1.8} />
      </span>
      <p className="text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl lg:text-[2.5rem]">
        {value}
        {suffix && <span className="text-[#d6be8a]">{suffix}</span>}
      </p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-slate-200 sm:mt-2 sm:text-xs sm:tracking-[.15em]">
        {label}
      </p>
      <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-[11px]">{sublabel}</p>
    </div>
  );
}

export default function TrustOverview() {
  const sectionRef = useRef(null);
  useHomeGsapSection(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="trust-overview"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 border-t border-[#e2e8f0] bg-white px-4 py-12 sm:px-6 sm:py-18 md:py-22`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Centered Header with Signature Capsule Pill */}
        <div className="mx-auto max-w-2xl text-center" data-gsap="up">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-[#fafaf9] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
            <Compass size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
            <span>What We Stand For</span>
          </p>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#0f172a] sm:text-4xl lg:text-[2.75rem]">
            Empowering Lives, <span className="text-[#8f7239]">Sustaining Futures.</span>
          </h2>
          <p className="mt-2.5 text-xs leading-relaxed text-[#475569] sm:mt-3.5 sm:text-base">
            Empathy, integrity, and community-owned progress across every initiative.
          </p>
        </div>

        {/* 4 Rounded Layered Pillar Cards */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4" data-gsap-group>
          {trustPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} data-gsap-item>
                <Link
                  to={pillar.to}
                  style={{ "--spotlight-color": "rgb(143 114 57 / 8%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full cursor-pointer flex-col items-center overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f5f4f0] px-3.5 py-6 text-center shadow-[0_8px_24px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#cbd5e1] hover:bg-white hover:shadow-[0_20px_42px_rgba(15,23,42,0.08)] sm:px-6 sm:py-8`}
                >
                  <span className="mb-3.5 grid h-12 w-12 place-items-center rounded-lg border border-[#e2e8f0] bg-white text-[#0f172a] shadow-2xs transition-colors duration-300 group-hover:border-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-[#d6be8a] sm:mb-5 sm:h-14 sm:w-14">
                    <Icon size={20} strokeWidth={1.8} className="sm:h-[22px] sm:w-[22px]" />
                  </span>

                  <h3 className="text-[13.5px] font-bold leading-snug text-[#0f172a] sm:text-lg">
                    {pillar.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-[#475569] sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                    {pillar.description}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#334155] transition-colors duration-300 group-hover:border-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-white sm:mt-5 sm:px-4 sm:py-1.5 sm:text-[11px]">
                    Explore →
                  </span>
                </Link>
              </div>
            );
          })}
        </div>

        {/* Contained Rounded Dark Executive Figures Showcase Card */}
        <div
          className="relative mt-8 overflow-hidden rounded-xl bg-[#0f172a] px-4 py-7 text-white shadow-[0_24px_60px_rgba(15,23,42,0.14)] sm:mt-12 sm:px-8 sm:py-10 lg:px-10"
          data-gsap="scale"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src={stripBgImage}
              alt=""
              data-gsap="scrub-y"
              className="h-[116%] w-full object-cover object-center opacity-15 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/95 via-[#111c33]/88 to-[#0f172a]/95" />
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            <StatItem
              target={5}
              label="Focus Sectors"
              sublabel="Core Rural & Social Tracks"
              icon={Compass}
            />
            <StatItem
              target={8}
              label="Core Priorities"
              sublabel="Action Mandate"
              icon={Layers}
            />
            <StatItem
              target={2023}
              label="Year Established"
              sublabel="Reg. No. 136/2023"
              icon={ShieldCheck}
            />
            <StatItem
              target={100}
              suffix="%"
              label="Local Ownership"
              sublabel="NGO Darpan Verified"
              icon={Award}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
