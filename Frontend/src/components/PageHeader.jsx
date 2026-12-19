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
    <section className="relative overflow-hidden bg-[#111c33] px-4 py-9 text-white sm:px-5 sm:py-16 md:py-24">
      {/* Background Image + Readability Gradient */}
      {bgImage ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={bgImage}
            alt=""
            className={`h-full w-full object-cover ${bgPosition} scale-[1.03] opacity-90`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/88 via-[#111c33]/68 to-[#111c33]/28"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/50 via-transparent to-[#0f172a]/20"></div>
        </div>
      ) : (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#111c33] via-[#1a2b4c] to-[#233b66]"
          aria-hidden="true"
        ></div>
      )}

      {/* Subtle Ambient Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#c8ad72]/8 blur-3xl"></div>
        <div className="pointer-events-none absolute -left-20 -bottom-24 h-72 w-72 rounded-full bg-white/[0.04] blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-medium text-white/80 sm:mb-5 sm:text-xs">
          <Link to="/" className="transition-colors hover:text-[#d6be8a]">
            Home
          </Link>
          {parentCrumb && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={parentCrumb.to} className="transition-colors hover:text-[#d6be8a]">
                {parentCrumb.label}
              </Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-[#d6be8a]">{breadcrumb}</span>
        </nav>

        <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#d6be8a] sm:mb-3 sm:text-xs">
          <span className="h-px w-5 bg-[#d6be8a] sm:w-6"></span>
          {eyebrow}
        </p>

        <h1 className="max-w-3xl text-2xl font-extrabold leading-tight tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)] sm:text-5xl lg:text-6xl">
          {title}{" "}
          {highlight && <span className="text-[#d6be8a]">{highlight}</span>}
        </h1>

        {description && (
          <p className="mt-2.5 max-w-2xl line-clamp-2 text-xs leading-relaxed text-slate-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:mt-4 sm:line-clamp-none sm:text-base md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
