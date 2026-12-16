import { Link } from "react-router-dom";

export default function PageHeader({
  eyebrow,
  title,
  highlight,
  description,
  breadcrumb,
  parentCrumb,
  bgImage,
  bgPosition = "object-center",
}) {
  return (
    <section className="relative overflow-hidden bg-[#073f2b] px-5 py-16 text-white md:py-24">
      {/* Background Image + Emerald Readability Gradient */}
      {bgImage ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={bgImage}
            alt=""
            className={`h-full w-full object-cover ${bgPosition} scale-[1.03] opacity-90`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#042419]/88 via-[#073f2b]/68 to-[#073f2b]/28"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#042419]/50 via-transparent to-[#042419]/20"></div>
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#073f2b] via-[#0b4933] to-[#126344]"
          aria-hidden="true"
        ></div>
      )}

      {/* Subtle Ambient Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-[orb-drift_14s_ease-in-out_infinite] absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#f2cf45]/12 blur-3xl"></div>
        <div className="animate-[orb-drift_20s_ease-in-out_infinite_reverse] absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-[#176f4e]/35 blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-white/80">
          <Link to="/" className="transition-colors hover:text-[#f2cf45]">
            Home
          </Link>
          {parentCrumb && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={parentCrumb.to} className="transition-colors hover:text-[#f2cf45]">
                {parentCrumb.label}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-[#f2cf45]">{breadcrumb}</span>
        </nav>

        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#f2cf45]">
          <span className="h-0.5 w-7 bg-[#f2cf45]"></span>
          {eyebrow}
        </p>

        <h1 className="max-w-3xl text-3xl font-extrabold leading-tight tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-6xl">
          {title}{" "}
          {highlight && <span className="text-[#f2cf45]">{highlight}</span>}
        </h1>

        {description && (
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:text-base md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
