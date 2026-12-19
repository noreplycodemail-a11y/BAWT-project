import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Sprout,
  TreePine,
  Users,
  GraduationCap,
  HeartPulse,
  CheckCircle2,
  ArrowRight,
  Compass,
  Presentation,
  Globe2,
  Handshake,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import CoreImpact from "../components/CoreImpact";
import Impact from "../components/Impact";
import headerActivitiesImg from "../../assets/header-activities.jpg";
import agricultureImg from "../../assets/focus-agriculture.jpg";
import environmentImg from "../../assets/focus-environment.jpg";
import empowermentImg from "../../assets/focus-empowerment.jpg";
import educationImg from "../../assets/focus-education.jpg";
import healthcareImg from "../../assets/focus-healthcare.jpg";
import trainingImg from "../../assets/image-3.jpeg";
import farmerFieldImg from "../../assets/image-4.jpeg";
import womenGroupImg from "../../assets/image-5.jpeg";
import mentorSessionImg from "../../assets/image-6.jpeg";
import { BTN_SHIMMER_CLASS, OSCAR_BORDER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";

const programTracks = [
  {
    id: "agriculture",
    tab: "Agriculture & Farmers",
    icon: Sprout,
    title: "Agriculture & Farmer Support",
    audience: "Smallholder Farmers · FPOs · Rural Producers",
    summary:
      "Equipping farming families with technical know-how, sustainable crop practices, and market-oriented rural advisory to improve productivity and farm income.",
    interventions: [
      "Comprehensive capacity-building in farming, horticulture, fisheries, and animal husbandry",
      "Technical guidance on agri-rural marketing and digital empowerment for FPOs",
      "Expert field sessions led by agronomists, plant pathologists, and retired banking specialists",
    ],
    image: agricultureImg,
    position: "object-[center_20%]",
  },
  {
    id: "environment",
    tab: "Environment & Ecology",
    icon: TreePine,
    title: "Environment & Sustainability",
    audience: "Rural & Peri-Urban Communities · Local Institutions",
    summary:
      "Driving community-led ecological conservation through afforestation, green landscaping, responsible resource management, and climate action.",
    interventions: [
      "Large-scale plantation drives, biodiversity conservation, and green landscaping",
      "Nature-based solutions aimed at carbon emission reduction",
      "Community awareness on responsible waste management, water conservation, and pollution control",
    ],
    image: environmentImg,
    position: "object-center",
  },
  {
    id: "empowerment",
    tab: "Women & Youth",
    icon: Users,
    title: "Women & Youth Empowerment",
    audience: "Women SHGs · Women-Led Enterprises · Rural Youth",
    summary:
      "Connecting women and rural youth with practical digital tools, enterprise training, and holistic development opportunities for independent livelihoods.",
    interventions: [
      "Strategic digital marketing solutions to grow revenue for women-led enterprises, FPOs, and SHGs",
      "Market-driven career guidance and self-employment mentorship for rural youth",
      "Holistic youth engagement through artistic expression, cultural heritage, and athletic excellence",
    ],
    image: empowermentImg,
    position: "object-[center_20%]",
  },
  {
    id: "education",
    tab: "Education & Skills",
    icon: GraduationCap,
    title: "Education & Skill Development",
    audience: "Students · Young Learners · Community Leaders",
    summary:
      "Supporting future-ready learning, vocational readiness, and thoughtful innovation so learners build confidence and solve everyday challenges.",
    interventions: [
      "Structured career guidance and practical skill-building workshops",
      "Digital literacy and practical technology adoption for emerging entrepreneurs",
      "Professional-grade advisory and training modules designed with academic & industry specialists",
    ],
    image: educationImg,
    position: "object-[center_20%]",
  },
  {
    id: "healthcare",
    tab: "Healthcare & Welfare",
    icon: HeartPulse,
    title: "Healthcare & Social Welfare",
    audience: "Women · Children · Underserved Families",
    summary:
      "Strengthening access to essential wellness support, nutrition education, and mental health awareness while protecting community dignity.",
    interventions: [
      "Interactive health, nutrition, and preventive wellness workshops for women and children",
      "Mental health awareness and practical everyday well-being education",
      "Inclusive social welfare outreach delivered in partnership with local institutions",
    ],
    image: healthcareImg,
    position: "object-[center_20%]",
  },
];

const deliveryModel = [
  {
    step: "01",
    tag: "Listen & Map",
    title: "Community Identification",
    detail: "Working alongside FPOs, SHGs, and local leaders to identify practical grassroots gaps.",
    highlight: "Field assessments with local collectives & village coordinators",
    image: trainingImg,
    alt: "Community participants and organizers gathered during grassroots assessment",
    icon: Compass,
  },
  {
    step: "02",
    tag: "Train & Mentor",
    title: "Specialist-Led Workshops",
    detail: "Deploying domain experts across agriculture, banking, IT, and nutrition for hands-on training.",
    highlight: "Direct mentorship from agronomists, educators & retired bankers",
    image: mentorSessionImg,
    alt: "Domain experts leading an interactive workshop with community participants",
    icon: Presentation,
  },
  {
    step: "03",
    tag: "Connect & Scale",
    title: "Digital & Market Integration",
    detail: "Connecting rural enterprises and youth to modern digital marketing and livelihood channels.",
    highlight: "E-marketing, branding & market access for SHGs and rural youth",
    image: womenGroupImg,
    alt: "Women participants learning digital and livelihood enterprise skills",
    icon: Globe2,
  },
  {
    step: "04",
    tag: "Own & Sustain",
    title: "Self-Managed Continuity",
    detail: "Transitioning programs into locally owned, commercially sustainable community assets.",
    highlight: "Local leaders and FPOs running independent income models",
    image: farmerFieldImg,
    alt: "Farmers collaborating independently on sustainable agricultural practices",
    icon: Handshake,
  },
];

export default function ActivitiesPage() {
  const { search } = useLocation();
  const [activeTrackId, setActiveTrackId] = useState(() => {
    const param = new URLSearchParams(search).get("track");
    return programTracks.some((t) => t.id === param) ? param : programTracks[0].id;
  });
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  useEffect(() => {
    const param = new URLSearchParams(search).get("track");
    if (param && programTracks.some((t) => t.id === param)) {
      setActiveTrackId(param);
    }
  }, [search]);

  const activeTrack =
    programTracks.find((track) => track.id === activeTrackId) || programTracks[0];
  const activeStep = deliveryModel[activeStepIndex] || deliveryModel[0];

  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Programs, Focus Areas &"
        highlight="Initiatives"
        breadcrumb="Our activities"
        bgImage={headerActivitiesImg}
        bgPosition="object-[center_35%]"
        description="From farmer capacity building and environmental conservation to women-led enterprises, rural youth training, and community healthcare."
      />

      {/* =========================================
          1. INTERACTIVE 5-PROGRAM DEEP DIVE
          ========================================= */}
      <section id="focus-title" className="scroll-mt-20 bg-white px-5 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:items-end md:justify-between">
            <div data-reveal="left">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
                <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
                Program blueprint
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
                Explore our <span className="text-[#8f7239]">five core tracks</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569] md:text-base" data-reveal="right">
              Select a program area to view specific field interventions and target communities.
            </p>
          </div>

          {/* Interactive Tabs */}
          <div className="mb-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Program tracks">
            {programTracks.map((track) => {
              const Icon = track.icon;
              const isSelected = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTrackId(track.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-bold transition-all duration-300 sm:text-sm ${
                    isSelected
                      ? "border-[#0f172a] bg-[#0f172a] text-[#d6be8a] shadow-sm"
                      : "border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] hover:border-[#94a3b8] hover:bg-white"
                  }`}
                >
                  <Icon size={16} />
                  {track.tab}
                </button>
              );
            })}
          </div>

          {/* Active Track Detail Panel */}
          <div
            key={activeTrack.id}
            className="grid items-stretch overflow-hidden rounded-md border border-[#e2e8f0] bg-[#f8fafc] shadow-sm lg:grid-cols-[1fr_1.05fr] animate-[hero-mask-up_380ms_cubic-bezier(0.22,1,0.36,1)_both]"
          >
            <div className="group relative min-h-[260px] overflow-hidden bg-[#111c33] lg:min-h-[380px]">
              <img
                src={activeTrack.image}
                alt={activeTrack.title}
                className={`h-full w-full object-cover ${activeTrack.position} transition-transform duration-700 ease-out group-hover:scale-105`}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/75 via-transparent to-transparent" />
              <div className={OSCAR_BORDER_CLASS} />
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <span className="inline-block rounded-full bg-[#0f172a]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#e5d3a7] shadow-xs backdrop-blur-sm">
                  {activeTrack.audience}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <h3 className="text-2xl font-bold text-[#0f172a] sm:text-3xl">
                  {activeTrack.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {activeTrack.summary}
                </p>

                <h4 className="mt-6 text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
                  Key Interventions
                </h4>
                <ul className="mt-3 space-y-3 border-t border-[#e2e8f0] pt-4">
                  {activeTrack.interventions.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1e293b]">
                      <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#8f7239]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-6">
                <Link
                  to={`/activities/${activeTrack.id}`}
                  className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#1e293b]`}
                >
                  Open Dedicated Page
                  <ArrowRight size={15} className="text-[#d6be8a] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/partner"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#0f172a] transition-colors hover:border-[#0f172a]"
                >
                  Collaborate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. FIELD DELIVERY METHODOLOGY (Clean Light Feature)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} scroll-mt-20 border-t-2 border-[#e2e8f0] bg-white px-5 py-16 text-[#0f172a] md:py-24`}>
        <div className="mx-auto max-w-7xl">
          {/* Header Row */}
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#e2e8f0] pb-8 lg:mb-12 lg:flex-row lg:items-end">
            <div data-reveal="left" className="max-w-2xl">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8f7239]">
                <span className="h-px w-7 bg-[#8f7239]" data-reveal="line"></span>
                On-ground execution
              </p>
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
                How every initiative <span className="text-[#8f7239]">reaches the field</span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base" data-reveal="right">
              Select any stage below to see how our team moves from local listening to long-term community ownership.
            </p>
          </div>

          {/* Interactive Split Layout */}
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            {/* Left: Interactive Connected 4-Stage Rail */}
            <div className="relative space-y-2 pl-6 sm:pl-8 before:absolute before:left-[11px] before:top-6 before:bottom-6 before:w-px before:bg-[#cbd5e1] sm:before:left-[13px]">
              {deliveryModel.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeStepIndex === index;

                return (
                  <button
                    key={item.step}
                    type="button"
                    onClick={() => setActiveStepIndex(index)}
                    onMouseEnter={() => setActiveStepIndex(index)}
                    className={`group relative flex w-full cursor-pointer items-start gap-4 rounded-md border px-4 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? "border-[#cbd5e1] bg-[#f8fafc] shadow-xs opacity-100"
                        : "border-transparent bg-transparent opacity-70 hover:bg-[#f8fafc]/70 hover:opacity-100"
                    }`}
                  >
                    {/* Active / Inactive Rail Node */}
                    <span
                      className={`absolute -left-[21px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 sm:-left-[29px] sm:h-5 sm:w-5 ${
                        isActive
                          ? "scale-110 border-[#0f172a] bg-[#0f172a] shadow-sm"
                          : "border-[#cbd5e1] bg-[#f8fafc] group-hover:border-[#8f7239]"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? "bg-[#d6be8a]" : "bg-[#94a3b8]"
                        }`}
                      />
                    </span>

                    {/* Icon Badge */}
                    <span
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border transition-all duration-300 ${
                        isActive
                          ? "border-[#0f172a] bg-[#0f172a] text-[#d6be8a] shadow-xs"
                          : "border-[#e2e8f0] bg-white text-[#0f172a] group-hover:border-[#94a3b8]"
                      }`}
                    >
                      <Icon size={18} />
                    </span>

                    {/* Stage Content */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[.15em] text-[#8f7239]">
                          Step {item.step} · {item.tag}
                        </span>
                        <ArrowRight
                          size={15}
                          className={`transition-transform duration-300 ${
                            isActive
                              ? "translate-x-0 text-[#0f172a]"
                              : "-translate-x-1 text-[#94a3b8] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                          }`}
                        />
                      </div>

                      <h3 className="mt-1 text-lg font-bold text-[#0f172a] sm:text-xl">
                        {item.title}
                      </h3>

                      <p
                        className={`mt-1.5 text-xs leading-relaxed transition-colors duration-300 sm:text-sm ${
                          isActive ? "text-[#334155]" : "text-[#475569]"
                        }`}
                      >
                        {item.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Dynamic Field Visual Frame synced with Active Stage */}
            <div data-reveal="image">
              <div className="relative overflow-hidden rounded-md border border-[#e2e8f0] bg-white shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  {deliveryModel.map((item, idx) => {
                    const isCurrent = idx === activeStepIndex;
                    return (
                      <img
                        key={item.step}
                        src={item.image}
                        alt={item.alt}
                        className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-700 ease-out ${
                          isCurrent ? "scale-100 opacity-100" : "scale-105 opacity-0"
                        }`}
                      />
                    );
                  })}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/20 to-transparent" />
                  <div className={OSCAR_BORDER_CLASS} />

                  {/* Top Stage Counter Pill */}
                  <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0f172a]/85 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
                    <span className="h-2 w-2 rounded-full bg-[#d6be8a]" />
                    Stage {activeStep.step} of 04
                  </div>

                  {/* Bottom Active Stage Info */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                    <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#d6be8a]">
                      {activeStep.tag}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">
                      {activeStep.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-200 sm:text-sm">
                      {activeStep.highlight}
                    </p>

                    {/* Stage Selector Progress Pills */}
                    <div className="mt-4 flex items-center gap-2">
                      {deliveryModel.map((stepItem, dotIdx) => (
                        <button
                          key={stepItem.step}
                          type="button"
                          aria-label={`View stage ${stepItem.step}: ${stepItem.title}`}
                          onClick={() => setActiveStepIndex(dotIdx)}
                          className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                            dotIdx === activeStepIndex
                              ? "w-10 bg-[#d6be8a]"
                              : "w-4 bg-white/35 hover:bg-white/65"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CoreImpact />
      <Impact />
    </>
  );
}
