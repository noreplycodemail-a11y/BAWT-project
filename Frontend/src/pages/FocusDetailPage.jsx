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
          1. SECTOR OVERVIEW & KEY INTERVENTIONS
          ========================================= */}
      <section className="bg-white px-5 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.95fr_1.05fr] lg:items-start lg:gap-16">
          {/* Left: Narrative + Audience + Mentors + SDGs */}
          <div data-reveal="left">
            <Link
              to="/activities"
              className="mb-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.14em] text-[#176f4e] transition-colors hover:text-[#073f2b]"
            >
              <ArrowLeft size={14} />
              All Focus Areas
            </Link>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-4xl">
              Why this work matters on the ground
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#596a60] sm:text-base">
              {track.deepDive}
            </p>

            {/* Target Communities */}
            <div className="mt-7 border-t border-[#e3e9e4] pt-5">
              <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.14em] text-[#8b6a2c]">
                <Users size={13} />
                Primary Communities Served
              </p>
              <p className="mt-1.5 text-sm font-semibold text-[#12392d]">{track.audience}</p>
            </div>

            {/* Lead Specialists */}
            <div className="mt-5 border-t border-[#e3e9e4] pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#8b6a2c]">
                Guided By
              </p>
              <ul className="mt-2 space-y-1 text-sm text-[#40564b]">
                {track.mentors.map((mentor) => (
                  <li key={mentor} className="font-medium">
                    · {mentor}
                  </li>
                ))}
              </ul>
            </div>

            {/* Aligned SDGs */}
            <div className="mt-5 border-t border-[#e3e9e4] pt-5">
              <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.14em] text-[#176f4e]">
                <Globe2 size={13} />
                UN SDG Alignment
              </p>
              <div className="flex flex-wrap gap-2">
                {track.sdgs.map((sdg) => (
                  <span
                    key={sdg}
                    className="rounded-md border border-[#d8e6da] bg-[#f4f9f5] px-3 py-1 text-xs font-semibold text-[#12392d]"
                  >
                    {sdg}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/partner"
                className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#073f2b] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#176f4e]`}
              >
                Partner on {track.tab}
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#176f4e]/30 px-5 py-3 text-xs font-bold text-[#176f4e] transition-colors hover:border-[#176f4e] hover:bg-[#f4f9f5]"
              >
                Contact Trust Desk
              </Link>
            </div>
          </div>

          {/* Right: Editorial Key Interventions + Field Photo */}
          <div data-reveal="right" style={{ transitionDelay: "90ms" }}>
            <div className="group relative overflow-hidden rounded-md border border-[#dfe8e1] shadow-md">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={track.fieldImage}
                  alt={track.fieldCaption}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05291c]/80 via-transparent to-transparent" />
                <div className={OSCAR_BORDER_CLASS} />
                <p className="absolute inset-x-0 bottom-0 p-4 text-xs font-medium text-white sm:p-5 sm:text-sm">
                  {track.fieldCaption}
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-xs font-bold uppercase tracking-[.16em] text-[#176f4e]">
                Key Field Interventions
              </h3>
              <ul className="mt-3 divide-y divide-[#e3e9e4] border-y border-[#e3e9e4]">
                {track.interventions.map((point) => (
                  <li key={point} className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-[#2c4237]">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#176f4e]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcomes Strip */}
            <div className="mt-6 rounded-md border border-[#e3e9e4] bg-[#faf8f0] p-5">
              <h3 className="text-xs font-bold uppercase tracking-[.15em] text-[#8b6a2c]">
                Intended Community Outcomes
              </h3>
              <ul className="mt-2.5 space-y-2 text-sm text-[#2c4237]">
                {track.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6bd4b]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          2. 3-STEP SECTOR EXECUTION TIMELINE (Clean Light Canvas)
          ========================================= */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#dfe8e1] bg-[#faf8f0] px-5 py-16 md:py-20`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl" data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]" data-reveal="line"></span>
              Field Execution
            </p>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-4xl">
              How we deliver <span className="text-[#176f4e]">{track.fullTitle}</span>
            </h2>
          </div>

          <div className="grid gap-8 border-t border-[#d8e3da] pt-8 md:grid-cols-3">
            {track.deliverables.map((item, idx) => (
              <div
                key={item.step}
                data-reveal
                style={{ transitionDelay: `${idx * 75}ms` }}
                className="relative"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-2xl font-black text-[#176f4e]/35">{item.step}</span>
                  <span className="h-px flex-1 bg-[#d8e3da]" />
                </div>
                <h3 className="text-lg font-bold text-[#12392d]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#596a60]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          3. EXPLORE OTHER FOCUS AREAS
          ========================================= */}
      <section className="border-t border-[#dfe8e1] bg-white px-5 py-14 md:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-[#12392d] sm:text-2xl">
              Explore other focus areas
            </h2>
            <Link
              to="/activities"
              className="text-xs font-bold uppercase tracking-[.14em] text-[#176f4e] transition-colors hover:text-[#073f2b]"
            >
              View All Activities →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherTracks.map((other) => {
              const OtherIcon = other.icon;
              return (
                <Link
                  key={other.id}
                  to={`/activities/${other.id}`}
                  className="group flex cursor-pointer items-center justify-between gap-3 rounded-md border border-[#dfe8e1] bg-[#f8fbf8] px-4 py-4 transition-colors duration-300 hover:border-[#176f4e] hover:bg-white"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#eef5ef] text-[#176f4e] transition-colors group-hover:bg-[#073f2b] group-hover:text-[#f2cf45]">
                      <OtherIcon size={17} />
                    </span>
                    <span className="truncate text-sm font-bold text-[#12392d] group-hover:text-[#176f4e]">
                      {other.fullTitle}
                    </span>
                  </div>
                  <ArrowRight size={15} className="shrink-0 text-[#176f4e] transition-transform group-hover:translate-x-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
