import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Sprout,
  HeartPulse,
  GraduationCap,
  TrendingUp,
  Briefcase,
  TreePine,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import headerAboutImg from "../../assets/header-about.jpg";
import headerTeamImg from "../../assets/header-team.jpg";
import focusEmpowermentImg from "../../assets/focus-empowerment.jpg";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";
import { useHomeGsapSection } from "../utils/gsapHome";

const coreValues = [
  {
    num: "01",
    name: "Empathy",
    detail:
      "Listening closely to rural families, farmers, women, and youth so every initiative responds to real grassroots priorities.",
  },
  {
    num: "02",
    name: "Integrity",
    detail:
      "Maintaining transparent governance, statutory compliance, and accountable stewardship across every partnership and field program.",
  },
  {
    num: "03",
    name: "Collaboration",
    detail:
      "Bringing together corporate leaders, academic scholars, retired industry veterans, and local collectives toward shared goals.",
  },
];

const ownershipPillars = [
  {
    step: "01",
    label: "Consortium",
    detail: "Corporate leaders, government scholars, and retired industry veterans.",
  },
  {
    step: "02",
    label: "Collectives",
    detail: "Strengthening FPOs, SHGs, and rural entrepreneurs with digital tools.",
  },
  {
    step: "03",
    label: "Exit Path",
    detail: "Long-term commercial sustainability owned locally by communities.",
  },
];

const sdgAlignments = [
  {
    code: "SDG 02",
    title: "Zero Hunger & Agri-Productivity",
    detail: "Technical support across farming, horticulture, fisheries, and animal husbandry.",
    icon: Sprout,
  },
  {
    code: "SDG 03",
    title: "Good Health & Well-Being",
    detail: "Interactive health, nutrition, and everyday wellness workshops for women and children.",
    icon: HeartPulse,
  },
  {
    code: "SDG 04",
    title: "Quality Education & Skills",
    detail: "Future-ready learning, structured career guidance, and practical skill training.",
    icon: GraduationCap,
  },
  {
    code: "SDG 05",
    title: "Women-Led Enterprises",
    detail: "Strategic digital marketing and revenue enablement for FPOs and women SHGs.",
    icon: TrendingUp,
  },
  {
    code: "SDG 08",
    title: "Rural Youth Livelihoods",
    detail: "Market-driven training fostering self-employment and commercial sustainability.",
    icon: Briefcase,
  },
  {
    code: "SDG 13",
    title: "Climate Action & Ecology",
    detail: "Large-scale plantation, green landscaping, and nature-based carbon reduction.",
    icon: TreePine,
  },
];

const governanceLedger = [
  { label: "Registered Trust Name", value: "Brothers & Associates Welfare Trust" },
  { label: "Registration Number", value: "Regd. No. 136 / 2023 (Established 2023)" },
  { label: "Legal Framework", value: "Registered under the Indian Trusts Act, 1882 · CSR-1" },
  { label: "NGO Darpan ID", value: "UP/2025/0623357" },
  { label: "Chief Trustee & Treasurer", value: "Asif Riaz — Plant Pathologist & Agri-Rural Empowerment Specialist" },
  { label: "Registered Office", value: "23 Mahfooz Nagar, Near SBI Bhitauli Sitapur Rd, Lucknow, UP 226013" },
];

export default function AboutPage() {
  const pageRef = useRef(null);
  useHomeGsapSection(pageRef);

  return (
    <div ref={pageRef} className="overflow-x-clip bg-[#fafaf9]">
      {/* =========================================
          ORIGINAL PHOTO PAGE HEADER
          ========================================= */}
      <PageHeader
        eyebrow="Who we are"
        title="About Brothers & Associates"
        highlight="Welfare Trust"
        breadcrumb="About"
        bgImage={headerAboutImg}
        description="A collective of experienced professionals united by a mission to drive sustainable community development through strategic empowerment, technical expertise, and collaborative partnerships."
      />

      {/* =========================================
          1. MISSION, IDENTITY & CORE VALUES
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
          <div className="min-w-0" data-gsap="left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
              Our mission &amp; identity
            </div>

            <h2 className="text-2xl font-bold leading-[1.15] tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
              A professional consortium built for{" "}
              <span className="text-[#8f7239]">grassroots empowerment.</span>
            </h2>

            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#475569] sm:mt-5 sm:line-clamp-none sm:text-base">
              Registered in 2023 under the Indian Trusts Act, 1882, Brothers &amp; Associates Welfare Trust brings
              together corporate professionals, government-certified scholars, and retired sector specialists to
              strengthen agricultural resilience, youth skills, and community welfare.
            </p>

            {/* Core Values Stack */}
            <div className="mt-5 grid gap-2.5 sm:mt-8 sm:gap-3.5" data-gsap-group>
              {coreValues.map((value) => (
                <div
                  key={value.name}
                  data-gsap-item
                  className="group flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-3.5 sm:gap-4 sm:p-5 transition-colors hover:border-[#cbd5e1] hover:bg-white"
                >
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[11px] font-bold text-[#8f7239] transition-colors group-hover:bg-[#0f172a] group-hover:text-white sm:h-8 sm:w-8 sm:text-xs">
                    {value.num}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f172a] sm:text-sm">
                      {value.name}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:mt-1 sm:line-clamp-none sm:text-sm">{value.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sunlit Field Showcase */}
          <div className="min-w-0" data-gsap="right">
            <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-2 shadow-sm sm:p-2.5">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#e2e8f0] sm:aspect-[4/3]">
                <img
                  src={focusEmpowermentImg}
                  alt="Women self-help group members collaborating with field coordinators"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-1 pt-2.5 sm:pb-1.5 sm:pt-3.5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8f7239] sm:text-[11px]">
                    Community-First Execution
                  </p>
                  <p className="text-xs font-semibold text-[#0f172a] sm:text-sm">
                    Lucknow HQ · Multi-District Field Network
                  </p>
                </div>
                <span className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] sm:px-3 sm:py-1 sm:text-xs">
                  Est. 2023
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. EXIT STRATEGY & OWNERSHIP MODEL (CLEAN LIGHT SURFACE)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto grid max-w-7xl items-center gap-8 sm:gap-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
          {/* Left Crisp Field Photo */}
          <div className="min-w-0 order-2 lg:order-1" data-gsap="left">
            <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-sm sm:p-2.5">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#e2e8f0] sm:aspect-[4/3]">
                <img
                  src={headerTeamImg}
                  alt="BAWT agricultural specialists reviewing field plans with local farmers"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between px-2 pb-1 pt-2.5 text-[11px] sm:pb-1.5 sm:pt-3.5 sm:text-xs">
                <span className="font-semibold text-[#0f172a]">Technical Mentorship on the Ground</span>
              </div>
            </div>
          </div>

          {/* Right Strategic Pillars */}
          <div className="min-w-0 order-1 lg:order-2" data-gsap="right">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] shadow-sm sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
              From expertise to action
            </div>

            <h2 className="text-2xl font-bold leading-[1.15] tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
              Designed for self-managed{" "}
              <span className="text-[#8f7239]">community ownership.</span>
            </h2>

            <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#475569] sm:mt-5 sm:line-clamp-none sm:text-base">
              We design our welfare programs with a clear exit strategy that shifts ownership from our trust to the
              local ecosystem. By training community leaders, partnering with FPOs and SHGs, and introducing practical
              digital tools, initiatives evolve into self-sustained community assets.
            </p>

            <div className="mt-5 grid gap-2.5 sm:mt-8 sm:grid-cols-3 sm:gap-3.5" data-gsap-group>
              {ownershipPillars.map((pillar) => (
                <div
                  key={pillar.step}
                  data-gsap-item
                  className="rounded-xl border border-[#e2e8f0] bg-white p-3.5 shadow-xs transition-colors hover:border-[#cbd5e1] sm:p-4"
                >
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#8f7239]">
                    {pillar.step} · {pillar.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:mt-2">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          3. SUSTAINABLE DEVELOPMENT GOALS (SDGs)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col gap-3 sm:mb-10 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-4">
            <div className="min-w-0" data-gsap="left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
                Global goals, local action
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
                Advancing the <span className="text-[#8f7239]">Sustainable Development Goals</span>
              </h2>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#475569] sm:text-sm md:text-base" data-gsap="right">
              Connecting grassroots community welfare with measurable environmental and social impact priorities.
            </p>
          </div>

          <div
            className="grid grid-cols-2 divide-x divide-y divide-[#e2e8f0] overflow-hidden rounded-xl border border-[#e2e8f0] bg-white lg:grid-cols-3"
            data-gsap-group
          >
            {sdgAlignments.map((sdg) => {
              const Icon = sdg.icon;
              return (
                <div
                  key={sdg.code}
                  data-gsap-item
                  className="group min-w-0 p-3.5 transition-colors duration-300 hover:bg-[#fafaf9] sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#8f7239] sm:px-3 sm:py-1 sm:text-[10px]">
                      {sdg.code}
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#e2e8f0] bg-[#fafaf9] text-[#0f172a] transition-colors duration-300 group-hover:border-[#0f172a] group-hover:bg-[#0f172a] group-hover:text-white sm:h-9 sm:w-9">
                      <Icon size={15} className="sm:h-[17px] sm:w-[17px]" />
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-xs font-bold leading-snug text-[#0f172a] transition-colors group-hover:text-[#8f7239] sm:mt-4 sm:text-lg">
                    {sdg.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#475569] sm:mt-1.5 sm:line-clamp-none sm:text-sm">
                    {sdg.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          4. STATUTORY GOVERNANCE LEDGER & NEXT STEPS
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto grid max-w-7xl items-start gap-7 sm:gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
          {/* Left Compliance Ledger */}
          <div className="min-w-0" data-gsap="left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] shadow-sm sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <ShieldCheck size={13} className="text-[#8f7239]" />
              Transparency &amp; statutory compliance
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Registration &amp; governance profile
            </h2>

            <dl
              className="mt-5 divide-y divide-[#e2e8f0] overflow-hidden rounded-xl border border-[#e2e8f0] bg-white px-4 shadow-sm sm:mt-7 sm:px-7"
              data-gsap-rows
            >
              {governanceLedger.map((row) => (
                <div
                  key={row.label}
                  data-gsap-row
                  className="grid gap-0.5 py-3 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-4 sm:py-4"
                >
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-[#8f7239] sm:text-xs">
                    {row.label}
                  </dt>
                  <dd className="text-xs font-medium text-[#0f172a] sm:text-sm">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Action Card */}
          <div
            data-gsap="right"
            className="min-w-0 rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-sm sm:p-9"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-[#8f7239]">
              Explore further
            </div>

            <h3 className="mt-3 text-2xl font-bold leading-snug text-[#0f172a]">
              See our work in action or collaborate with our team.
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Learn about our five focus areas, meet our consortium of domain experts, or propose a community
              partnership.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/activities"
                className={`${BTN_SHIMMER_CLASS} group inline-flex items-center justify-between rounded-full bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e293b]`}
              >
                Explore Our Activities
                <ArrowRight size={17} className="text-[#d6be8a] transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/team"
                className="group inline-flex items-center justify-between rounded-full border border-[#cbd5e1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#0f172a] hover:bg-[#fafaf9]"
              >
                Meet Our Experts
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              <Link
                to="/partner"
                className="group inline-flex items-center justify-between rounded-full border border-[#cbd5e1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
              >
                Partner With Us
                <ArrowUpRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
