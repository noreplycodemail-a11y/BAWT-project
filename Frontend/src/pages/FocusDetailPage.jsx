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
      <section className="bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-12 lg:grid-cols-[.92fr_1.08fr] lg:items-start lg:gap-16">
          {/* Left Column: Stays Pinned While Right Side Scrolls */}
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <div data-reveal="left">
              <Link
                to="/activities"
                className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[#8f7239] transition-colors hover:text-[#0f172a] sm:mb-5 sm:text-xs"
              >
                <ArrowLeft size={14} />
                All Focus Areas
              </Link>

              <h2 className="text-2xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-4xl">
                Why this work matters on the ground
              </h2>

              <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#475569] sm:mt-4 sm:line-clamp-none sm:text-base">
                {track.deepDive}
              </p>

              {/* Compact Fact Block on Mobile */}
              <div className="mt-5 rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-4 sm:mt-6 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
                {/* Target Communities */}
                <div className="sm:border-t sm:border-[#e2e8f0] sm:pt-4">
                  <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#8f7239] sm:text-[11px]">
                    <Users size={13} />
                    Primary Communities Served
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[#0f172a] sm:mt-1.5 sm:text-sm">{track.audience}</p>
                </div>

                {/* Lead Specialists */}
                <div className="mt-3.5 border-t border-[#e2e8f0] pt-3.5 sm:mt-4 sm:pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#8f7239] sm:text-[11px]">
                    Guided By
                  </p>
                  <ul className="mt-1 space-y-1 text-xs text-[#334155] sm:mt-1.5 sm:text-sm">
                    {track.mentors.map((mentor) => (
                      <li key={mentor} className="font-medium">
                        · {mentor}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Aligned SDGs */}
                <div className="mt-3.5 border-t border-[#e2e8f0] pt-3.5 sm:mt-4 sm:pt-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#8f7239] sm:text-[11px]">
                    <Globe2 size={13} />
                    UN SDG Alignment
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {track.sdgs.map((sdg) => (
                      <span
                        key={sdg}
                        className="rounded-full border border-[#e2e8f0] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#334155] sm:px-3 sm:py-1 sm:text-xs"
                      >
                        {sdg}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
                <Link
                  to="/partner"
                  className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0f172a] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-[#1e293b] sm:px-6 sm:py-3 sm:text-xs`}
                >
                  Partner on {track.tab}
                  <ArrowRight size={14} className="text-[#d6be8a] transition-transform group-hover:translate-x-1 sm:h-[15px] sm:w-[15px]" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-4 py-2.5 text-[11px] font-semibold text-[#0f172a] transition-colors hover:border-[#0f172a] sm:px-5 sm:py-3 sm:text-xs"
                >
                  Contact Trust Desk
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Rich Scrolling Flow */}
          <div className="min-w-0 space-y-8 sm:space-y-10" data-reveal="right" style={{ transitionDelay: "90ms" }}>
            {/* 1. Framed Field Visual */}
            <div className="group overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-2 shadow-sm sm:p-2.5">
              <div className="aspect-[16/10] overflow-hidden rounded-lg bg-[#e2e8f0]">
                <img
                  src={track.fieldImage}
                  alt={track.fieldCaption}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <p className="px-2 pb-1 pt-2.5 text-xs font-medium text-[#334155] sm:text-sm">
                {track.fieldCaption}
              </p>
            </div>

            {/* 2. Key Field Interventions */}
            <div data-reveal>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8f7239]">
                <span className="h-px w-6 bg-[#8f7239]" data-reveal="line" />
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
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#8f7239]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3. How We Deliver */}
            <div>
              <p className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#8f7239]" data-reveal="left">
                <span className="h-px w-6 bg-[#8f7239]" data-reveal="line" />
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
                    <span className="absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#0f172a] bg-white transition-colors group-hover:bg-[#0f172a]">
                      <span className="h-1 w-1 rounded-full bg-[#8f7239]" />
                    </span>

                    <span className="text-xs font-bold tracking-widest text-[#8f7239]">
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
              className="rounded-md border border-[#e2e8f0] border-l-4 border-l-[#0f172a] bg-[#f8fafc] p-6"
            >
              <h3 className="text-xs font-bold uppercase tracking-[.15em] text-[#8f7239]">
                Intended Community Outcomes
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm text-[#1e293b] sm:text-[15px]">
                {track.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8f7239]" />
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
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-10 sm:px-5 sm:py-14 md:py-16`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
            <h2 className="text-lg font-bold text-[#0f172a] sm:text-2xl">
              Explore other focus areas
            </h2>
            <Link
              to="/activities"
              className="text-[11px] font-bold uppercase tracking-[.14em] text-[#8f7239] transition-colors hover:text-[#0f172a] sm:text-xs"
            >
              View All Activities →
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {otherTracks.map((other, idx) => {
              const OtherIcon = other.icon;
              return (
                <div key={other.id} data-reveal="scale" style={{ transitionDelay: `${idx * 65}ms` }} className="min-w-0">
                  <Link
                    to={`/activities/${other.id}`}
                    className="group flex h-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[#e2e8f0] bg-white px-3 py-3 transition-colors duration-300 hover:border-[#94a3b8] sm:gap-3 sm:px-4 sm:py-4"
                  >
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#fafaf9] text-[#0f172a] transition-colors group-hover:bg-[#0f172a] group-hover:text-[#d6be8a] sm:h-9 sm:w-9">
                        <OtherIcon size={15} className="sm:h-[17px] sm:w-[17px]" />
                      </span>
                      <span className="truncate text-xs font-bold text-[#0f172a] group-hover:text-[#8f7239] sm:text-sm">
                        {other.fullTitle}
                      </span>
                    </div>
                    <ArrowRight size={14} className="shrink-0 text-[#8f7239] transition-transform group-hover:translate-x-1 sm:h-[15px] sm:w-[15px]" />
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
