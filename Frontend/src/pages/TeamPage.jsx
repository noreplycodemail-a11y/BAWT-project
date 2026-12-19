import { Link } from "react-router-dom";
import {
  UserRound,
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
import workshopImage from "../../assets/image-3.jpeg";
import womenImage from "../../assets/image-5.jpeg";
import meetingImage from "../../assets/image-6.jpeg";
import {
  BTN_SHIMMER_CLASS,
  OSCAR_BORDER_CLASS,
  SECTION_SEAM_CLASS,
  SPOTLIGHT_CARD_CLASS,
  handleSpotlightMove,
} from "../utils/motion";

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
    icon: GraduationCap,
    title: "Academic Institutions",
    detail: "Research-backed training curricula in agronomy, horticulture, nutrition, and sustainable development.",
  },
  {
    icon: Briefcase,
    title: "Corporate Leadership",
    detail: "Strategic advisory, digital growth frameworks, and structured career readiness mentorship.",
  },
  {
    icon: Landmark,
    title: "Government Bodies",
    detail: "Alignment with public rural welfare priorities, institutional convergence, and grassroots mobilization.",
  },
  {
    icon: Award,
    title: "Seasoned Veterans",
    detail: "Decades of banking, media, and field execution experience guiding locally owned livelihoods.",
  },
];

const gallery = [
  { src: workshopImage, alt: "Community members attending a training programme", label: "Community Training" },
  { src: womenImage, alt: "Women participating in a welfare programme", label: "Women Empowerment" },
  { src: meetingImage, alt: "Trust members discussing programme plans", label: "Strategy & Mentorship" },
];

function MemberPortrait({ image, name, initials, variant = "expert" }) {
  const isChief = variant === "chief";

  if (image) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-md border border-[#c8ad72]/45 bg-[#1e293b] shadow-sm ${
          isChief ? "h-56 w-full sm:h-64 sm:w-56" : "h-24 w-24 sm:h-28 sm:w-28"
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
      className={`relative flex shrink-0 flex-col items-center justify-center overflow-hidden rounded-md border border-dashed ${
        isChief
          ? "h-52 w-full border-[#c8ad72]/40 bg-[#1e293b] text-[#d6be8a] sm:h-64 sm:w-56"
          : "h-24 w-24 border-[#cbd5e1] bg-[#f8fafc] text-[#0f172a] sm:h-28 sm:w-28"
      }`}
      aria-label={`${name} portrait placeholder`}
    >
      <span
        className={`font-extrabold tracking-tight ${
          isChief ? "text-4xl text-[#d6be8a]" : "text-2xl text-[#0f172a]"
        }`}
      >
        {initials}
      </span>
      <span
        className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
          isChief
            ? "bg-white/10 text-slate-200"
            : "bg-white/80 text-[#475569]"
        }`}
      >
        <UserRound size={10} />
        Photo slot
      </span>
    </div>
  );
}

export default function TeamPage() {
  return (
    <>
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
          1. CHIEF TRUSTEE DETAILED SPOTLIGHT
          ========================================= */}
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8" data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
              <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
              Trust leadership
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              Guiding vision &amp; stewardship
            </h2>
          </div>

          <div
            className={`${SPOTLIGHT_CARD_CLASS} relative overflow-hidden rounded-lg border border-white/10 bg-[#0f172a] p-6 text-white shadow-lg sm:p-10`}
            data-reveal="scale"
            style={{ "--spotlight-color": "rgb(200 173 114 / 10%)" }}
            onPointerMove={(e) => handleSpotlightMove(e)}
          >
            <div className="relative z-10 flex flex-col gap-7 sm:flex-row sm:items-center sm:gap-10">
              <MemberPortrait
                image={chiefTrustee.image}
                name={chiefTrustee.name}
                initials={chiefTrustee.initials}
                variant="chief"
              />

              <div className="flex-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#c8ad72]/35 bg-[#c8ad72]/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-[#e5d3a7]">
                  {chiefTrustee.designation}
                </div>

                <h3 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                  {chiefTrustee.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-[#d6be8a] sm:text-base">
                  {chiefTrustee.headline}
                </p>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  {chiefTrustee.bio}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {chiefTrustee.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-slate-100"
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
          2. DETAILED EXPERT PROFILES (With Photo Slots)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t-2 border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div data-reveal="left">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
                <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
                Domain specialists
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
                A Team of Experts with{" "}
                <span className="text-[#8f7239]">Proven Experience</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569] md:text-base" data-reveal="right">
              Multidisciplinary mentors driving training, workshops, digital enablement, and community capacity building.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {experts.map((expert, index) => (
              <div
                key={expert.name}
                data-reveal="scale"
                style={{ transitionDelay: `${index * 70}ms` }}
              >
                <article
                  className={`${SPOTLIGHT_CARD_CLASS} group relative flex h-full flex-col justify-between rounded-md border border-[#e2e8f0] bg-white p-6 shadow-2xs transition-colors duration-300 hover:border-[#94a3b8] hover:shadow-md sm:p-7`}
                  style={{ "--spotlight-color": "rgb(143 114 57 / 8%)" }}
                  onPointerMove={(e) => handleSpotlightMove(e)}
                >
                  <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start">
                    <MemberPortrait
                      image={expert.image}
                      name={expert.name}
                      initials={expert.initials}
                    />

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-[.15em] text-[#8f7239]">
                          {expert.domain}
                        </span>
                        <span className="text-xl font-black text-[#0f172a]/10">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="mt-1 text-xl font-bold text-[#0f172a] transition-colors group-hover:text-[#8f7239] sm:text-2xl">
                        {expert.name}
                      </h3>
                      <p className="mt-1 text-xs font-semibold leading-relaxed text-[#475569] sm:text-sm">
                        {expert.role}
                      </p>
                      <div className="mt-3 h-0.5 w-10 rounded-full bg-[#8f7239] transition-all duration-300 group-hover:w-20" />
                    </div>
                  </div>

                  <p className="relative z-10 mt-5 text-sm leading-relaxed text-[#475569]">
                    {expert.summary}
                  </p>

                  <div className="relative z-10 mt-5 flex flex-wrap gap-2 border-t border-[#e2e8f0] pt-4">
                    {expert.highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#f8fafc] px-3 py-1 text-xs font-medium text-[#0f172a]"
                      >
                        <CheckCircle2 size={12} className="text-[#8f7239]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          3. ADVISORY CONSORTIUM MODEL (PDF Page 4)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#1e335a] bg-[#111c33] px-5 py-16 text-white md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
            <div data-reveal="left">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#d6be8a]">
                <Sprout size={15} />
                Consortium strength
              </p>
              <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                An elite consortium backing{" "}
                <span className="text-[#d6be8a]">grassroots execution.</span>
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-slate-200 sm:text-base" data-reveal="right">
              Our diverse talent pool is strategically deployed to deliver high-impact training, workshops, and mentorship—equipping farmers, youth, and women with specialized skills for scalable self-employment models.
            </p>
          </div>

          <div className="grid gap-6 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {consortiumPillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 70}ms` }}
                  className="border-l-2 border-[#c8ad72]/45 pl-4"
                >
                  <Icon size={22} className="text-[#d6be8a]" />
                  <h3 className="mt-3 text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================
          4. FIELD MOMENTS GALLERY + MENTOR CTA
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div data-reveal="left">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
                <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
                Experts in action
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
                Workshops &amp; field mentorship
              </h2>
            </div>
            <Link
              to="/partner"
              className={`${BTN_SHIMMER_CLASS} group inline-flex w-fit items-center gap-2.5 rounded-full bg-[#0f172a] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1e293b]`}
              data-reveal="right"
            >
              Join as a Mentor or Partner
              <ArrowRight size={15} className="text-[#d6be8a] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {gallery.map((item, index) => (
              <div
                key={item.label}
                data-reveal="image"
                style={{ transitionDelay: `${index * 90}ms` }}
                className="group relative overflow-hidden rounded-md border border-[#e2e8f0] shadow-sm"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/75 via-transparent to-transparent" />
                <div className={OSCAR_BORDER_CLASS} />
                <span className="absolute bottom-4 left-4 z-10 rounded bg-[#0f172a]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-xs">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
