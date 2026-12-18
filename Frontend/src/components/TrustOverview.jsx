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

const trustPillars = [
  {
    title: "Farmer & Rural Support",
    description: "Agronomy & market advisory for farmers.",
    to: "/activities/agriculture",
    topBar: "bg-[#f2cf45]",
    icon: Sprout,
  },
  {
    title: "Environment & Ecology",
    description: "Plantation, water care & climate action.",
    to: "/activities/environment",
    topBar: "bg-[#0073e5]",
    icon: TreePine,
  },
  {
    title: "Education & Skill Growth",
    description: "Youth skills, career clarity & digital tools.",
    to: "/activities/education",
    topBar: "bg-[#ca8a04]",
    icon: GraduationCap,
  },
  {
    title: "Health & Social Welfare",
    description: "Nutrition, wellness & family care.",
    to: "/activities/healthcare",
    topBar: "bg-[#111c33]",
    icon: HeartPulse,
  },
];

function StatItem({ target, suffix = "", label, sublabel, icon: Icon, isGold = true }) {
  const { ref, value } = useCountUp(target, 1200);

  return (
    <div
      ref={ref}
      className={`group relative flex flex-col items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] px-3 py-4 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.08] sm:px-5 sm:py-6 ${
        isGold ? "hover:border-[#f2cf45]/45" : "hover:border-[#60a5fa]/45"
      }`}
    >
      <span
        className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] ${
          isGold ? "bg-[#f2cf45]/60" : "bg-[#60a5fa]/60"
        } opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
      />
      <span
        className={`mb-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full ring-1 transition-transform duration-300 group-hover:scale-110 sm:mb-3 sm:h-12 sm:w-12 ${
          isGold
            ? "bg-[#f2cf45]/12 text-[#f2cf45] ring-[#f2cf45]/30"
            : "bg-[#60a5fa]/12 text-[#60a5fa] ring-[#60a5fa]/30"
        }`}
      >
        <Icon size={19} className="sm:h-5 sm:w-5" />
      </span>
      <p className="text-2xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl lg:text-[2.6rem]">
        {value}
        {suffix && <span className="text-[#f2cf45]">{suffix}</span>}
      </p>
      <p className="mt-1 text-[10px] font-bold uppercase tracking-[.12em] text-slate-100 sm:mt-2 sm:text-xs sm:tracking-[.15em]">
        {label}
      </p>
      <p className="mt-0.5 text-[10px] text-slate-400 sm:mt-1 sm:text-[11px]">{sublabel}</p>
    </div>
  );
}

export default function TrustOverview() {
  return (
    <section
      id="trust-overview"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 border-t-2 border-[#e2e8f0] bg-white`}
    >
      {/* Top White Band: Centered Identity Quote + 4 Colored Cards */}
      <div className="px-4 py-10 sm:px-5 sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center" data-reveal>
            <p className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#ca8a04] sm:mb-3 sm:text-xs">
              <span className="h-0.5 w-5 bg-[#ca8a04] sm:w-6" data-reveal="line" />
              What We Stand For
            </p>
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
              Empowering Lives, <span className="text-[#ca8a04]">Sustaining Futures.</span>
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:mt-3 sm:text-base">
              Empathy, integrity, and community-owned progress across every initiative.
            </p>
          </div>

          {/* 4 Refined Editorial Pillar Cards */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-10 sm:gap-5 lg:mt-12 lg:grid-cols-4">
            {trustPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-reveal="scale"
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <Link
                    to={pillar.to}
                    style={{ "--spotlight-color": "rgb(202 138 4 / 10%)" }}
                    onPointerMove={(e) => handleSpotlightMove(e)}
                    className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full cursor-pointer flex-col items-center overflow-hidden rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-3 py-4 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#ca8a04]/45 hover:bg-white hover:shadow-[0_18px_36px_rgba(15,23,42,0.08)] sm:px-6 sm:py-8`}
                  >
                    {/* Subtle Top Accent Bar */}
                    <span className={`pointer-events-none absolute inset-x-0 top-0 h-[3px] ${pillar.topBar} opacity-85 transition-opacity duration-300 group-hover:opacity-100`} />

                    <span className="mb-2.5 grid h-11 w-11 place-items-center rounded-full bg-[#111c33] text-[#f2cf45] shadow-sm ring-4 ring-[#111c33]/5 transition-transform duration-300 group-hover:scale-105 sm:mb-5 sm:h-14 sm:w-14">
                      <Icon size={20} strokeWidth={1.9} className="sm:h-6 sm:w-6" />
                    </span>

                    <h3 className="text-[13px] font-bold leading-snug text-[#0f172a] transition-colors duration-300 group-hover:text-[#ca8a04] sm:text-lg">
                      {pillar.title}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-[11px] leading-snug text-[#475569] sm:mt-2 sm:line-clamp-none sm:text-sm sm:leading-relaxed">
                      {pillar.description}
                    </p>

                    <span className="mt-3 inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0f172a] transition-all duration-300 group-hover:border-[#f2cf45] group-hover:bg-[#f2cf45] group-hover:text-[#0b1324] sm:mt-5 sm:px-3.5 sm:py-1 sm:text-[11px]">
                      Explore →
                    </span>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Dark Atmospheric Strip: Verified Trust Key Figures */}
      <div className="relative overflow-hidden bg-[#0b1324] px-4 py-8 text-white sm:px-5 sm:py-12 md:py-14">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={stripBgImage}
            alt=""
            className="h-full w-full object-cover object-center opacity-20 grayscale"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_20%,rgb(242_207_69/12%),transparent_45%),radial-gradient(ellipse_at_85%_80%,rgb(0_115_229/14%),transparent_45%),linear-gradient(to_right,rgba(11,19,36,0.92),rgba(17,28,51,0.85),rgba(11,19,36,0.92))]" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            <StatItem
              target={5}
              label="Focus Sectors"
              sublabel="Core Rural & Social Tracks"
              icon={Compass}
              isGold
            />
            <StatItem
              target={8}
              label="Core Priorities"
              sublabel="Action Mandate"
              icon={Layers}
              isGold={false}
            />
            <StatItem
              target={2023}
              label="Year Established"
              sublabel="Reg. No. 136/2023"
              icon={ShieldCheck}
              isGold
            />
            <StatItem
              target={100}
              suffix="%"
              label="Local Ownership"
              sublabel="NGO Darpan Verified"
              icon={Award}
              isGold={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
