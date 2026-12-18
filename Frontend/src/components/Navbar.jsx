import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HeartHandshake, Mail, MapPin } from "lucide-react";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import { BTN_SHIMMER_CLASS } from "../utils/motion";

const navLinks = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/activities", label: "Our initiatives" },
  { to: "/team", label: "Our team" },
  { to: "/partner", label: "Partner" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const handleHomeClick = () => {
    closeMenu();
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* =========================================
          1. TOP UTILITY BAR (Matching Footer Gradient)
          ========================================= */}
      <div className="w-full bg-[#111c33] [background-image:radial-gradient(ellipse_at_78%_0%,rgb(242_207_69/14%),transparent_42%),linear-gradient(115deg,#111c33_0%,#0b1324_58%,#1a2b4c_100%)] px-3 text-[11px] font-medium text-white/90 sm:px-5 sm:text-[12px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 py-1.5 sm:py-2">
          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-start sm:gap-5">
            <a href="mailto:trust.bawt@gmail.com" className="flex items-center gap-1.5 transition-colors hover:text-[#f2cf45]">
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#f2cf45]" aria-hidden="true" />
              <span>trust.bawt@gmail.com</span>
            </a>

            <span className="hidden h-3.5 w-px bg-white/25 sm:inline-block" aria-hidden="true"></span>

            <div className="flex items-center gap-1.5">
              <MapPin className="hidden h-3.5 w-3.5 shrink-0 text-[#f2cf45] sm:inline-block" aria-hidden="true" />
              <span>
                <span className="hidden sm:inline">Lucknow, UP · </span>Regd. Trust (136/2023)
              </span>
            </div>
          </div>

          <div className="hidden items-center gap-4 md:flex">
            <span className="text-[11px] font-medium text-slate-300">Inspire <span className="text-[#f2cf45]">·</span> Transform <span className="text-[#f2cf45]">·</span> Empower</span>
            <div className="flex items-center gap-2.5 text-white/90">
              <a href="#ankur" aria-label="Facebook" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#f2cf45]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              <a href="#" aria-label="X" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#f2cf45]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="#" aria-label="YouTube" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#f2cf45]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
              <a href="#" aria-label="Instagram" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#f2cf45]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          2. MAIN NAVIGATION BAR (Clean White)
          ========================================= */}
      <header
        className={`sticky top-0 z-50 w-full px-3.5 transition-[padding,box-shadow,background-color] duration-300 sm:px-5 ${
          scrolled
            ? "border-b border-[#e2e8f0] bg-white/95 py-2 shadow-[0_12px_34px_rgb(15,23,42,0.09)] backdrop-blur-xl"
            : "border-b border-[#e2e8f0] bg-white py-2.5 sm:py-3"
        }`}
      >
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between gap-4" aria-label="Main navigation">
          <Link className="group flex shrink-0 items-center gap-2 sm:gap-2.5" to="/" onClick={handleHomeClick}>
            <img
              className="h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10 md:h-11"
              src={bawtLogo}
              alt="Brothers & Associates Welfare Trust"
            />
            <span className="text-[13px] font-bold leading-[1.12] tracking-tight text-[#0f172a] sm:text-[15px]">
              Brothers & Associates<br />
              <span className="text-[#ca8a04]">Welfare Trust</span>
            </span>
          </Link>

          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={item.to === "/" ? handleHomeClick : undefined}
                className={({ isActive }) =>
                  `relative py-1 text-[13.5px] font-medium transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#eab308] after:transition-transform after:duration-300 hover:after:scale-x-100 xl:text-[14.5px] ${
                    isActive
                      ? "font-semibold text-[#ca8a04] after:scale-x-100"
                      : "text-[#334155] hover:text-[#ca8a04]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right Contact Block + Sharp DONATE Button (Reference UI Layout) */}
          <div className="hidden shrink-0 items-center gap-5 md:flex">
            <a
              href="mailto:trust.bawt@gmail.com"
              className="group flex items-center gap-2.5 text-left transition-opacity hover:opacity-85"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#e2e8f0] text-[#475569] transition-colors group-hover:border-[#ca8a04] group-hover:text-[#ca8a04]">
                <Mail size={16} strokeWidth={1.8} />
              </span>
              <span className="leading-tight">
                <span className="block text-[12px] font-bold text-[#0f172a]">Any questions?</span>
                <span className="block text-[11px] font-medium text-[#64748b]">trust.bawt@gmail.com</span>
              </span>
            </a>

            <Link
              to="/donate"
              className={`${BTN_SHIMMER_CLASS} inline-flex items-center gap-1.5 rounded-[3px] bg-[#f2cf45] px-5 py-2.5 text-[12px] font-extrabold uppercase tracking-[.12em] text-[#0b1324] shadow-sm transition-all duration-300 hover:bg-[#fde047] hover:shadow-md`}
            >
              <HeartHandshake size={15} strokeWidth={2.2} className="shrink-0" aria-hidden="true" />
              Donate
            </Link>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/donate"
              onClick={closeMenu}
              aria-hidden={menuOpen}
              tabIndex={menuOpen ? -1 : undefined}
              className={`inline-flex items-center gap-1 rounded-[3px] bg-[#f2cf45] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0b1324] shadow-xs transition-all duration-200 md:hidden ${
                menuOpen ? "pointer-events-none scale-95 opacity-0" : "opacity-100"
              }`}
            >
              <HeartHandshake size={13} strokeWidth={2.2} className="shrink-0" aria-hidden="true" />
              Donate
            </Link>
            <button
              className="flex flex-col gap-1.5 rounded-md p-2 text-[#0f172a] transition-colors hover:bg-gray-200/50"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={`h-0.5 w-7 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
              <span className={`h-0.5 w-7 bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}></span>
              <span className={`h-0.5 w-7 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
            </button>
          </div>

          <div
            className={`absolute -left-3.5 top-full flex w-[calc(100%+1.75rem)] flex-col gap-4 overflow-hidden border-b border-gray-200 bg-white px-6 shadow-xl transition-all duration-300 ease-out sm:-left-5 sm:w-[calc(100%+2.5rem)] lg:hidden ${
              menuOpen
                ? "pointer-events-auto max-h-[32rem] translate-y-0 py-6 opacity-100"
                : "pointer-events-none max-h-0 -translate-y-2 border-b-0 py-0 opacity-0"
            }`}
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={item.to === "/" ? handleHomeClick : closeMenu}
                className={({ isActive }) =>
                  `text-[15px] font-bold transition-colors ${
                    isActive ? "text-[#ca8a04]" : "text-[#0f172a]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-2 flex flex-col gap-2.5 border-t border-gray-200 pt-5">
              <Link
                to="/donate"
                onClick={closeMenu}
                className={`${BTN_SHIMMER_CLASS} inline-flex w-full items-center justify-center gap-2 rounded-[3px] bg-[#f2cf45] px-6 py-3 text-center text-[14px] font-extrabold uppercase tracking-wider text-[#0b1324] shadow-sm`}
              >
                <HeartHandshake size={17} strokeWidth={2.2} className="shrink-0" aria-hidden="true" />
                Donate Now →
              </Link>
              <Link
                to="/partner"
                onClick={closeMenu}
                className="w-full rounded-[3px] border border-[#0073e5]/30 bg-[#eef6fe] px-6 py-2.5 text-center text-[14px] font-bold text-[#005bb8]"
              >
                Partner with us
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
