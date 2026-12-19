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
import communityWorkshopImg from "../../assets/image-5.jpeg";
import mentorshipImg from "../../assets/image-6.jpeg";
import commitmentsBg from "../../assets/commitments-bg.jpg";
import {
  BTN_SHIMMER_CLASS,
  OSCAR_BORDER_CLASS,
  SECTION_SEAM_CLASS,
  TILT_CARD_CLASS,
  handleSpotlightMove,
  resetSpotlightTilt,
} from "../utils/motion";

const coreValues = [
  {
    name: "Empathy",
    detail:
      "Listening closely to rural families, farmers, women, and youth so every initiative responds to real grassroots priorities.",
  },
  {
    name: "Integrity",
    detail:
      "Maintaining transparent governance, statutory compliance, and accountable stewardship across every partnership and field program.",
  },
  {
    name: "Collaboration",
    detail:
      "Bringing together corporate leaders, academic scholars, retired industry veterans, and local collectives toward shared goals.",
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
  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="About Brothers & Associates"
        highlight="Welfare Trust"
        breadcrumb="About"
        bgImage={headerAboutImg}
        description="Catalyzing sustainable change, empowering communities, and creating enduring value through empathy, integrity, and collaboration."
      />

      {/* =========================================
          1. OUR STORY, MISSION & CORE VALUES
          ========================================= */}
      <section className="relative overflow-hidden bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-16">
          <div>
            <p
              className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]"
              data-reveal="left"
            >
              <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
              Our mission &amp; identity
            </p>
            <h2
              className="text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl"
              data-reveal="left"
              style={{ transitionDelay: "70ms" }}
            >
              Channeling resources and compassion into{" "}
              <span className="text-[#8f7239]">lasting progress.</span>
            </h2>
            <p
              className="mt-5 text-sm leading-relaxed text-[#475569] sm:text-base md:text-lg"
              data-reveal="left"
              style={{ transitionDelay: "120ms" }}
            >
              Established in 2023, Brothers &amp; Associates Welfare Trust brings together institutional knowledge, grassroots empathy, and collaborative partnerships to uplift farming communities, rural youth, and women across Uttar Pradesh and beyond.
            </p>

            {/* Editorial Left-Bordered Core Values */}
            <div className="mt-8 space-y-5 border-t border-[#e2e8f0] pt-7">
              {coreValues.map((item, index) => (
                <div
                  key={item.name}
                  data-reveal="left"
                  style={{ transitionDelay: `${160 + index * 65}ms` }}
                  className="border-l-2 border-[#8f7239] pl-4"
                >
                  <h3 className="text-base font-bold text-[#0f172a]">{item.name}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Framed Community Photo */}
          <div className="group relative" data-reveal="right" style={{ transitionDelay: "110ms" }}>
            <div data-reveal="image">
              <div
                className={`${TILT_CARD_CLASS} relative overflow-hidden rounded-md border-4 border-[#f8fafc] shadow-xl`}
                onPointerMove={(e) => handleSpotlightMove(e, 3.5)}
                onPointerLeave={resetSpotlightTilt}
              >
                <img
                  src={communityWorkshopImg}
                  alt="Women and community members participating in a BAWT livelihood workshop"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#111c33]/35 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className={OSCAR_BORDER_CLASS} />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-md border border-[#e2e8f0] bg-[#f1f5f9] px-5 py-3.5 text-xs sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0 sm:shadow-lg">
              <span className="font-bold uppercase tracking-[.14em] text-[#8f7239]">
                Inspire · Transform · Empower
              </span>
              <span className="font-semibold text-[#0f172a]">Est. 2023</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. SUSTAINABILITY & EXIT STRATEGY MODEL (PDF Page 3)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} overflow-hidden border-t border-[#1e335a] bg-[#111c33] px-5 py-16 text-white md:py-24`}>
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-16">
          {/* Left Workshop Photo */}
          <div className="group relative" data-reveal="image">
            <div className="relative overflow-hidden rounded-md border border-white/15 shadow-2xl">
              <img
                src={mentorshipImg}
                alt="Specialists mentoring community participants during a training workshop"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/70 via-transparent to-transparent" />
              <div className={OSCAR_BORDER_CLASS} />
            </div>
          </div>

          {/* Right Approach Copy */}
          <div>
            <p
              className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#d6be8a]"
              data-reveal="right"
            >
              <span className="h-px w-7 bg-[#d6be8a]" data-reveal="line"></span>
              From expertise to action
            </p>
            <h2
              className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              data-reveal="right"
              style={{ transitionDelay: "70ms" }}
            >
              Designed for{" "}
              <span className="text-[#d6be8a]">self-managed community ownership.</span>
            </h2>
            <p
              className="mt-5 text-sm leading-relaxed text-slate-200 sm:text-base md:text-lg"
              data-reveal="right"
              style={{ transitionDelay: "120ms" }}
            >
              We design our welfare programs with a clear exit strategy that shifts ownership from our trust to the local ecosystem. By training community leaders, collaborating with collectives like FPOs and SHGs, and introducing practical digital tools, our educational, health, and livelihood initiatives evolve into self-managed community assets.
            </p>

            {/* 3 Horizontal Pillars */}
            <div className="mt-8 grid gap-5 border-t border-white/15 pt-7 sm:grid-cols-3" data-reveal style={{ transitionDelay: "180ms" }}>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#d6be8a]">01 · Consortium</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Corporate leaders, government scholars, and retired industry veterans.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#d6be8a]">02 · Collectives</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Strengthening FPOs, SHGs, and rural entrepreneurs with digital tools.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#d6be8a]">03 · Exit Path</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Long-term commercial sustainability owned locally by communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          3. UN SDGs ALIGNMENT (CSR-Ready Mapping)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t-2 border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div data-reveal="left">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
                <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
                Global goals, local action
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
                Advancing the <span className="text-[#8f7239]">Sustainable Development Goals</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569] md:text-base" data-reveal="right">
              Connecting grassroots community welfare with measurable environmental and social impact priorities.
            </p>
          </div>

          <div className="grid divide-y divide-[#e2e8f0] border-y border-[#e2e8f0] bg-white sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
            {sdgAlignments.map((sdg, index) => {
              const Icon = sdg.icon;
              return (
                <div
                  key={sdg.code}
                  data-reveal
                  style={{ transitionDelay: `${index * 55}ms` }}
                  className="group p-6 transition-colors duration-300 hover:bg-[#f8fafc]"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded bg-[#0f172a] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#d6be8a]">
                      {sdg.code}
                    </span>
                    <Icon
                      size={20}
                      className="text-[#8f7239] transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0f172a] group-hover:text-[#8f7239]">
                    {sdg.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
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
      <section className={`${SECTION_SEAM_CLASS} relative overflow-hidden border-t border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={commitmentsBg}
            alt=""
            className="absolute inset-x-0 bottom-0 h-auto w-full rotate-180 opacity-45 [mask-image:linear-gradient(to_bottom,transparent_0%,black_30%,black_75%,transparent_100%)]"
          />
        </div>

        <div className="relative z-10 mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-16">
          {/* Left Typographic Compliance Table */}
          <div data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
              <ShieldCheck size={15} className="text-[#8f7239]" />
              Transparency &amp; statutory compliance
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Registration &amp; governance profile
            </h2>

            <dl className="mt-7 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
              {governanceLedger.map((row) => (
                <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[200px_1fr] sm:gap-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#8f7239]">
                    {row.label}
                  </dt>
                  <dd className="text-sm font-medium text-[#0f172a]">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Quick Navigation Panel */}
          <div data-reveal="right" className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] p-7 sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
              Explore further
            </p>
            <h3 className="mt-2 text-2xl font-bold leading-snug text-[#0f172a]">
              See our work in action or collaborate with our team.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">
              Learn about our five focus areas, meet our consortium of domain experts, or propose a community partnership.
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
                className="group inline-flex items-center justify-between rounded-full border border-[#cbd5e1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0f172a] transition-colors hover:border-[#0f172a] hover:bg-[#f1f5f9]"
              >
                Meet Our Experts
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/partner"
                className="group inline-flex items-center justify-between rounded-full border border-[#cbd5e1] bg-white px-6 py-3.5 text-sm font-semibold text-[#0f172a] transition-all hover:border-[#0f172a] hover:bg-[#0f172a] hover:text-white"
              >
                Partner With Us
                <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
