import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Globe2, Users } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { focusTracks } from "../data/focusTracks";
import { BTN_SHIMMER_CLASS, OSCAR_BORDER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";

export default function FocusDetailPage() {
  const { slug } = useParams();
  const track = focusTracks.find((item) => item.id === slug);

  if (!track) {
    return <Navigate to="/activities" replace />;
  }

  const otherTracks = focusTracks.filter((item) => item.id !== track.id);

  return (
    <>
      <PageHeader
        eyebrow={track.eyebrow}
        title={track.title}
        highlight={track.highlight}
        breadcrumb={track.fullTitle}
        parentCrumb={{ label: "Our activities", to: "/activities" }}
        bgImage={track.headerImage}
        bgPosition={track.headerPosition}
        description={track.summary}
      />

      {/* =========================================
          1. STICKY LEFT OVERVIEW + SCROLLING RIGHT STORY
          ========================================= */}
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.92fr_1.08fr] lg:items-start lg:gap-16">
          {/* Left Column: Stays Pinned While Right Side Scrolls */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div data-reveal="left">
              <Link
                to="/activities"
                className="mb-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#ca8a04] transition-colors hover:text-[#111c33]"
              >
                <ArrowLeft size={14} />
                All Focus Areas
              </Link>

              <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl">
                Why this work matters on the ground
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                {track.deepDive}
              </p>

              {/* Target Communities */}
              <div className="mt-6 border-t border-[#e2e8f0] pt-4">
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[#0073e5]">
                  <Users size={13} />
                  Primary Communities Served
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0f172a]">{track.audience}</p>
              </div>

              {/* Lead Specialists */}
              <div className="mt-4 border-t border-[#e2e8f0] pt-4">
                <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#0073e5]">
                  Guided By
                </p>
                <ul className="mt-1.5 space-y-1 text-sm text-[#334155]">
                  {track.mentors.map((mentor) => (
                    <li key={mentor} className="font-medium">
                      · {mentor}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Aligned SDGs */}
              <div className="mt-4 border-t border-[#e2e8f0] pt-4">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-[#0073e5]">
                  <Globe2 size={13} />
                  UN SDG Alignment
                </p>
                <div className="flex flex-wrap gap-2">
                  {track.sdgs.map((sdg) => (
                    <span
                      key={sdg}
                      className="rounded-md border border-[#0073e5]/25 bg-[#eef6fe] px-3 py-1 text-xs font-semibold text-[#0050a3]"
                    >
                      {sdg}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/partner"
                  className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#f2cf45] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#0b1324] shadow-sm transition-all hover:bg-[#fde047] hover:shadow-md`}
                >
                  Partner on {track.tab}
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0073e5]/30 bg-[#eef6fe] px-5 py-3 text-xs font-bold text-[#005bb8] transition-colors hover:border-[#0073e5] hover:bg-[#dcecfc]"
                >
                  Contact Trust Desk
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Rich Scrolling Flow */}
          <div className="space-y-10" data-reveal="right" style={{ transitionDelay: "90ms" }}>
            {/* 1. Framed Field Visual */}
            <div className="group relative overflow-hidden rounded-md border border-[#e2e8f0] shadow-md">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={track.fieldImage}
                  alt={track.fieldCaption}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 via-transparent to-transparent" />
                <div className={OSCAR_BORDER_CLASS} />
                <p className="absolute inset-x-0 bottom-0 p-4 text-xs font-medium text-white sm:p-5 sm:text-sm">
                  {track.fieldCaption}
                </p>
              </div>
            </div>

            {/* 2. Key Field Interventions */}
            <div data-reveal>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#ca8a04]">
                <span className="h-0.5 w-6 bg-[#ca8a04]" data-reveal="line" />
                What We Do
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-[#0f172a]">
                Key Field Interventions
              </h3>
              <ul className="mt-4 divide-y divide-[#e2e8f0] border-y border-[#e2e8f0]">
                {track.interventions.map((point, idx) => (
                  <li
                    key={point}
                    data-reveal
                    style={{ transitionDelay: `${idx * 65}ms` }}
                    className="flex items-start gap-3 py-4 text-sm leading-relaxed text-[#1e293b] sm:text-[15px]"
                  >
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#ca8a04]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. How We Deliver (Connected 3-Step Timeline inside Right Column) */}
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#ca8a04]" data-reveal="left">
                <span className="h-0.5 w-6 bg-[#ca8a04]" data-reveal="line" />
                Field Execution
              </p>
              <h3 className="text-2xl font-bold tracking-tight text-[#0f172a]" data-reveal="left">
                How we deliver {track.fullTitle}
              </h3>

              <div className="relative mt-6 pl-6 before:absolute before:left-[9px] before:top-3 before:bottom-3 before:w-px before:bg-[#cbd5e1]">
                {track.deliverables.map((item, idx) => (
                  <div
                    key={item.step}
                    data-reveal
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    className={`group relative py-5 ${
                      idx !== track.deliverables.length - 1 ? "border-b border-[#e2e8f0]" : ""
                    }`}
                  >
                    <span className="absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#ca8a04] bg-white transition-colors group-hover:bg-[#f2cf45]">
                      <span className="h-1 w-1 rounded-full bg-[#ca8a04]" />
                    </span>

                    <span className="text-xs font-black tracking-widest text-[#0073e5]">
                      STEP {item.step}
                    </span>
                    <h4 className="mt-1 text-lg font-bold text-[#0f172a]">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Intended Community Outcomes */}
            <div
              data-reveal="scale"
              className="rounded-md border border-[#e2e8f0] border-l-4 border-l-[#f2cf45] bg-[#f8fafc] p-6"
            >
              <h3 className="text-xs font-bold uppercase tracking-[.15em] text-[#0073e5]">
                Intended Community Outcomes
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#1e293b] sm:text-[15px]">
                {track.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ca8a04]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. EXPLORE OTHER FOCUS AREAS
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t-2 border-[#e2e8f0] bg-white px-5 py-14 md:py-16`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-[#0f172a] sm:text-2xl">
              Explore other focus areas
            </h2>
            <Link
              to="/activities"
              className="text-xs font-bold uppercase tracking-[.14em] text-[#ca8a04] transition-colors hover:text-[#111c33]"
            >
              View All Activities →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherTracks.map((other, idx) => {
              const OtherIcon = other.icon;
              return (
                <div key={other.id} data-reveal="scale" style={{ transitionDelay: `${idx * 65}ms` }}>
                  <Link
                    to={`/activities/${other.id}`}
                    className="group flex h-full cursor-pointer items-center justify-between gap-3 rounded-md border border-[#e2e8f0] bg-white px-4 py-4 transition-colors duration-300 hover:border-[#ca8a04]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#f1f5f9] text-[#ca8a04] transition-colors group-hover:bg-[#111c33] group-hover:text-[#f2cf45]">
                        <OtherIcon size={17} />
                      </span>
                      <span className="truncate text-sm font-bold text-[#0f172a] group-hover:text-[#ca8a04]">
                        {other.fullTitle}
                      </span>
                    </div>
                    <ArrowRight size={15} className="shrink-0 text-[#ca8a04] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
