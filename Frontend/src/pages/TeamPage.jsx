import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  GraduationCap,
  Landmark,
  Award,
  ArrowRight,
  Sprout,
  CheckCircle2,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import headerTeamImg from "../../assets/header-team.jpg";
import focusAgricultureImg from "../../assets/focus-agriculture.jpg";
import focusEmpowermentImg from "../../assets/focus-empowerment.jpg";
import focusEducationImg from "../../assets/focus-education.jpg";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";
import { useHomeGsapSection } from "../utils/gsapHome";

const chiefTrustee = {
  name: "Asif Riaz",
  initials: "AR",
  designation: "Chief Trustee & Treasurer",
  headline: "Plant Pathologist · Agri & Rural Marketing · Digital Empowerment",
  image: null, // Replace null with imported photo when available
  bio: "Leading strategic direction and grassroots execution at Brothers & Associates Welfare Trust, Asif Riaz brings deep expertise in plant pathology, agricultural & rural marketing, and digital empowerment to help farming communities adopt sustainable practices and reach wider markets.",
  focusTags: [
    "Plant Pathology",
    "Agri & Rural Marketing",
    "Digital Farmer Empowerment",
    "Trust Governance",
  ],
};

const experts = [
  {
    name: "Seema Parveen",
    initials: "SP",
    domain: "Economics, Nutrition & Career Design",
    role: "Economist, Educator, Nutrition Trainer & Career Ideas Designer",
    image: null, // Replace null with imported photo when available
    summary:
      "Designs interactive education, maternal & child nutrition workshops, and structured career guidance programs that empower rural youth and women to build confident, self-reliant futures.",
    highlights: ["Women & Child Nutrition Workshops", "Rural Youth Career Guidance"],
  },
  {
    name: "Aksa Nasir",
    initials: "AN",
    domain: "Technology & Digital Growth",
    role: "Young IT Entrepreneur, Software Developer & Growth, E-Marketing Specialist for Agri-Businesses",
    image: null, // Replace null with imported photo when available
    summary:
      "Helps women-led enterprises, FPOs, and SHGs leverage modern software tools and strategic digital marketing to scale revenue and connect rural producers directly with markets.",
    highlights: ["Digital Marketing for FPOs & SHGs", "Agri-Business E-Marketing"],
  },
  {
    name: "Dr. Subhasis Bhattacharjya",
    initials: "SB",
    domain: "Agronomy & Institutional Banking",
    role: "M.Sc. (Ag), Ph.D. Agronomy; Retd. General Manager, State Bank of India",
    image: null, // Replace null with imported photo when available
    summary:
      "Combines doctoral agronomy research with senior banking leadership to guide sustainable agricultural productivity, rural credit literacy, and commercially viable enterprise models.",
    highlights: ["Agronomy & Crop Advisory", "Rural Finance & Sustainability"],
  },
  {
    name: "J.P. Singh",
    initials: "JS",
    domain: "Agricultural Media & Outreach",
    role: "PG in Agriculture, Senior Agri-Journalist for TV Today; 25+ years experience",
    image: null, // Replace null with imported photo when available
    summary:
      "Brings over 25 years of agricultural journalism and mass communication expertise to amplify farmer voices, translate field innovations, and strengthen rural community outreach.",
    highlights: ["25+ Years Agri-Journalism", "Farmer Outreach & Awareness"],
  },
];

const consortiumPillars = [
  {
    num: "01",
    icon: GraduationCap,
    title: "Academic Institutions",
    detail: "Research-backed training curricula in agronomy, horticulture, nutrition, and sustainable development.",
  },
  {
    num: "02",
    icon: Briefcase,
    title: "Corporate Leadership",
    detail: "Strategic advisory, digital growth frameworks, and structured career readiness mentorship.",
  },
  {
    num: "03",
    icon: Landmark,
    title: "Government Bodies",
    detail: "Alignment with public rural welfare priorities, institutional convergence, and grassroots mobilization.",
  },
  {
    num: "04",
    icon: Award,
    title: "Seasoned Veterans",
    detail: "Decades of banking, media, and field execution experience guiding locally owned livelihoods.",
  },
];

const gallery = [
  {
    src: focusAgricultureImg,
    alt: "Agronomy specialist consulting farmers in the field",
    tag: "Field Advisory",
    label: "Agricultural Extension",
  },
  {
    src: focusEmpowermentImg,
    alt: "Women self-help group members planning livelihoods",
    tag: "SHG Collective",
    label: "Women Empowerment",
  },
  {
    src: focusEducationImg,
    alt: "Structured youth workshops and skill mentorship",
    tag: "Youth Readiness",
    label: "Education & Career Mentorship",
  },
];

function MemberPortrait({ image, name, initials, variant = "expert" }) {
  const isChief = variant === "chief";

  if (image) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#fafaf9] shadow-xs ${
          isChief ? "h-20 w-20 sm:h-60 sm:w-52" : "h-14 w-14 sm:h-24 sm:w-24"
        }`}
      >
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-xl border border-[#e2e8f0] bg-white ${
        isChief ? "h-16 w-16 rounded-full sm:h-60 sm:w-52 sm:rounded-xl shadow-xs" : "h-14 w-14 bg-[#fafaf9] sm:h-24 sm:w-24"
      }`}
      aria-label={`${name} monogram`}
    >
      <div
        className={`flex items-center justify-center rounded-full border border-[#c8ad72]/35 bg-[#fafaf9] font-extrabold tracking-tight text-[#0f172a] ${
          isChief ? "h-12 w-12 text-base sm:h-20 sm:w-20 sm:text-2xl" : "h-10 w-10 text-sm sm:h-12 sm:w-12 sm:text-lg"
        }`}
      >
        {initials}
      </div>
      {isChief && (
        <span className="mt-3 hidden text-[10px] font-bold uppercase tracking-[0.16em] text-[#8f7239] sm:inline">
          Chief Trustee
        </span>
      )}
    </div>
  );
}

export default function TeamPage() {
  const pageRef = useRef(null);
  useHomeGsapSection(pageRef);

  return (
    <div ref={pageRef} className="overflow-x-clip bg-[#fafaf9]">
      {/* Original PageHeader Preserved */}
      <PageHeader
        eyebrow="Leadership & expertise"
        title="Meet the"
        highlight="Visionaries"
        breadcrumb="Our team"
        bgImage={headerTeamImg}
        bgPosition="object-[center_30%]"
        description="Our trust brings together domain specialists from agriculture, economics, technology, banking, and rural media to mentor sustainable community progress."
      />

      {/* =========================================
          1. CHIEF TRUSTEE SPOTLIGHT (LIGHT CORPORATE CARD)
          ========================================= */}
      <section className="bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 sm:mb-8" data-gsap="left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
              Trust leadership
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Guiding vision &amp; <span className="text-[#8f7239]">stewardship.</span>
            </h2>
          </div>

          <div
            data-gsap="up"
            className="rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-5 shadow-sm sm:p-10"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
              <div className="flex items-center gap-4 sm:block">
                <MemberPortrait
                  image={chiefTrustee.image}
                  name={chiefTrustee.name}
                  initials={chiefTrustee.initials}
                  variant="chief"
                />
                <div className="sm:hidden">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#8f7239]">
                    {chiefTrustee.designation}
                  </div>
                  <h3 className="mt-1.5 text-xl font-bold tracking-tight text-[#0f172a]">
                    {chiefTrustee.name}
                  </h3>
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <div className="hidden items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#8f7239] sm:inline-flex">
                  {chiefTrustee.designation}
                </div>

                <h3 className="mt-4 hidden text-3xl font-bold tracking-tight text-[#0f172a] sm:block sm:text-4xl">
                  {chiefTrustee.name}
                </h3>
                <p className="text-xs font-semibold text-[#8f7239] sm:mt-1.5 sm:text-base">
                  {chiefTrustee.headline}
                </p>
                <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[#475569] sm:mt-4 sm:line-clamp-none sm:max-w-3xl sm:text-base">
                  {chiefTrustee.bio}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-6 sm:gap-2">
                  {chiefTrustee.focusTags.map((tag, tagIdx) => (
                    <span
                      key={tag}
                      className={`${tagIdx >= 2 ? "hidden sm:inline-flex" : "inline-flex"} rounded-full border border-[#e2e8f0] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#0f172a] sm:px-3.5 sm:py-1 sm:text-xs`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. DOMAIN SPECIALISTS GRID
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col gap-3 sm:mb-10 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-4">
            <div className="min-w-0" data-gsap="left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] shadow-sm sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
                Domain specialists
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
                A team of experts with{" "}
                <span className="text-[#8f7239]">proven experience.</span>
              </h2>
            </div>

            <p className="max-w-md text-xs leading-relaxed text-[#475569] sm:text-sm md:text-base" data-gsap="right">
              Multidisciplinary mentors driving training, workshops, digital enablement, and community capacity building.
            </p>
          </div>

          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2" data-gsap-group>
            {experts.map((expert, index) => (
              <article
                key={expert.name}
                data-gsap-item
                className="group flex h-full min-w-0 flex-col justify-between rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs transition-colors duration-300 hover:border-[#cbd5e1] sm:p-7"
              >
                <div>
                  <div className="flex flex-row items-start gap-3.5 sm:gap-5">
                    <MemberPortrait
                      image={expert.image}
                      name={expert.name}
                      initials={expert.initials}
                    />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-[10px] font-bold uppercase tracking-[0.13em] text-[#8f7239] sm:text-[11px]">
                          {expert.domain}
                        </span>
                        <span className="shrink-0 text-sm font-extrabold text-[#cbd5e1] sm:text-lg">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-0.5 text-lg font-bold text-[#0f172a] transition-colors group-hover:text-[#8f7239] sm:mt-1 sm:text-2xl">
                        {expert.name}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-xs font-semibold leading-relaxed text-[#475569] sm:mt-1 sm:line-clamp-none sm:text-sm">
                        {expert.role}
                      </p>
                      <div className="mt-2 h-0.5 w-8 rounded-full bg-[#c8ad72] transition-all duration-300 group-hover:w-16 sm:mt-3 sm:w-10" />
                    </div>
                  </div>

                  <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:mt-5 sm:line-clamp-none sm:text-sm">{expert.summary}</p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#e2e8f0] pt-3 sm:mt-5 sm:gap-2 sm:pt-4">
                  {expert.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-2.5 py-0.5 text-[11px] font-medium text-[#0f172a] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs"
                    >
                      <CheckCircle2 size={11} className="shrink-0 text-[#8f7239] sm:h-3 sm:w-3" />
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          3. ADVISORY CONSORTIUM MODEL (CLEAN LIGHT SURFACE)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 grid gap-4 sm:mb-12 sm:gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div className="min-w-0" data-gsap="left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <Sprout size={13} className="text-[#8f7239]" />
                Consortium strength
              </div>
              <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
                An elite consortium backing{" "}
                <span className="text-[#8f7239]">grassroots execution.</span>
              </h2>
            </div>

            <p className="text-xs leading-relaxed text-[#475569] sm:text-base" data-gsap="right">
              Our diverse talent pool is strategically deployed to deliver high-impact training, workshops, and
              mentorship — equipping farmers, youth, and women with specialized skills for scalable self-employment
              models.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4" data-gsap-group>
            {consortiumPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-gsap-item
                  className="group min-w-0 rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-3.5 transition-colors hover:border-[#cbd5e1] hover:bg-white sm:p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#0f172a] transition-colors group-hover:bg-[#0f172a] group-hover:text-white sm:h-10 sm:w-10">
                      <Icon size={16} className="sm:h-[18px] sm:w-[18px]" />
                    </span>
                    <span className="text-[11px] font-bold text-[#94a3b8] sm:text-xs">{pillar.num}</span>
                  </div>
                  <h3 className="mt-3 text-sm font-bold text-[#0f172a] sm:mt-4 sm:text-lg">{pillar.title}</h3>
                  <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#475569] sm:mt-1.5 sm:line-clamp-none sm:text-sm">{pillar.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          4. WORKSHOPS & FIELD MENTORSHIP + CTA
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0" data-gsap="left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] shadow-sm sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
                Experts in action
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
                Workshops &amp; field mentorship
              </h2>
            </div>

            <Link
              to="/partner"
              data-gsap="right"
              className={`${BTN_SHIMMER_CLASS} group inline-flex w-fit items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1e293b] sm:gap-2.5 sm:px-6 sm:py-3.5 sm:text-xs`}
            >
              Join as a Mentor or Partner
              <ArrowRight size={14} className="text-[#d6be8a] transition-transform group-hover:translate-x-1 sm:h-[15px] sm:w-[15px]" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3" data-gsap-group>
            {gallery.map((item, idx) => (
              <div
                key={item.label}
                data-gsap-item
                className={`group min-w-0 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-sm transition-colors hover:border-[#cbd5e1] sm:p-2.5 ${
                  idx === 0 ? "col-span-2 md:col-span-1" : ""
                }`}
              >
                <div className={`${idx === 0 ? "aspect-[16/9] md:aspect-[4/3]" : "aspect-[4/3]"} overflow-hidden rounded-lg bg-[#e2e8f0]`}>
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-1.5 pb-1 pt-2.5 sm:px-2 sm:pb-1.5 sm:pt-3.5">
                  <p className="text-[9px] font-bold uppercase tracking-[0.15em] text-[#8f7239] sm:text-[10px]">
                    {item.tag}
                  </p>
                  <p className="mt-0.5 text-xs font-bold text-[#0f172a] sm:text-sm">{item.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
