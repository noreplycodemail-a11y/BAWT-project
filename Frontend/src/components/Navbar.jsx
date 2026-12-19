import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, HeartHandshake, Plus } from "lucide-react";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import { BTN_SHIMMER_CLASS } from "../utils/motion";

const initiativeSubLinks = [
  { to: "/activities", label: "All Initiatives" },
  { to: "/activities/agriculture", label: "Agriculture & Farmer Support" },
  { to: "/activities/environment", label: "Environment & Sustainability" },
  { to: "/activities/empowerment", label: "Women & Youth Empowerment" },
  { to: "/activities/education", label: "Education & Skill Development" },
  { to: "/activities/healthcare", label: "Healthcare & Social Welfare" },
  { to: "/partner", label: "Partner With Us" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [initiativesOpen, setInitiativesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setInitiativesOpen(false);
  };

  const handleHomeClick = () => {
    closeMenu();
    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `relative py-1 text-[16px] font-semibold transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-center after:rounded-full after:bg-[#8f7239] after:transition-transform after:duration-300 lg:text-[17px] ${
      isActive
        ? "text-[#0f172a] after:scale-x-100"
        : "text-[#475569] after:scale-x-0 hover:text-[#0f172a] hover:after:scale-x-100"
    }`;

  const isInitiativesActive =
    pathname.startsWith("/activities") || pathname === "/partner";

  return (
    <header
      className={`pointer-events-none sticky top-0 z-50 w-full transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled ? "px-3 pt-2.5 sm:px-5 sm:pt-3.5" : "px-0 pt-0"
      }`}
    >
      <div
        className={`pointer-events-auto relative mx-auto transition-[max-width,border-radius,background-color,box-shadow,padding,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "max-w-[82rem] rounded-full border border-[#e2e8f0] bg-white/95 px-5 py-3 shadow-[0_14px_38px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-8 sm:py-3.5"
            : "max-w-[120rem] rounded-none border-b border-[#e2e8f0]/75 bg-[#fafaf9] px-4 py-4 shadow-none sm:px-6 sm:py-4.5"
        }`}
      >
        <nav
          className="relative mx-auto flex max-w-7xl items-center justify-between gap-4"
          aria-label="Main navigation"
        >
          {/* Left: Brand Logo & Name + Subtle Scrolled Vertical Divider */}
          <div className="flex shrink-0 items-center gap-4">
            <Link
              className="group flex shrink-0 items-center gap-3"
              to="/"
              onClick={handleHomeClick}
            >
              <img
                className={`w-auto shrink-0 object-contain transition-all duration-300 group-hover:scale-105 ${
                  scrolled ? "h-10 sm:h-12 md:h-[52px]" : "h-11 sm:h-12 md:h-[54px]"
                }`}
                src={bawtLogo}
                alt="Brothers & Associates Welfare Trust"
              />
              <span
                className={`font-extrabold leading-[1.12] tracking-tight text-[#0f172a] transition-all duration-300 ${
                  scrolled
                    ? "text-[15px] sm:text-[17px] md:text-[18.5px]"
                    : "text-[15.5px] sm:text-[17.5px] md:text-[19px]"
                }`}
              >
                Brothers &amp; Associates<br />
                <span className="font-bold text-[#8f7239]">Welfare Trust</span>
              </span>
            </Link>

            <span
              className={`hidden h-7 w-px bg-[#e2e8f0] transition-opacity duration-500 lg:block ${
                scrolled ? "opacity-100" : "opacity-0"
              }`}
              aria-hidden="true"
            />
          </div>

          {/* Center: Minimal 5-Item Menu */}
          <div className="hidden items-center gap-7 md:flex lg:gap-10">
            <NavLink to="/" end onClick={handleHomeClick} className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              About
            </NavLink>

            {/* Dropdown Menu */}
            <div className="group relative py-1">
              <Link
                to="/activities"
                className={`relative inline-flex items-center gap-1 py-1 text-[16px] font-semibold transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-center after:rounded-full after:bg-[#8f7239] after:transition-transform after:duration-300 lg:text-[17px] ${
                  isInitiativesActive
                    ? "text-[#0f172a] after:scale-x-100"
                    : "text-[#475569] after:scale-x-0 hover:text-[#0f172a] hover:after:scale-x-100"
                }`}
              >
                <span>Initiatives</span>
                <Plus
                  size={16}
                  strokeWidth={2.2}
                  className="text-[#8f7239] transition-transform duration-200 group-hover:rotate-45"
                  aria-hidden="true"
                />
              </Link>

              <div className="pointer-events-none invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100">
                <div className="w-64 rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-[0_18px_40px_rgba(15,23,42,0.1)]">
                  {initiativeSubLinks.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      className={`block rounded-lg px-3.5 py-2 text-[14px] font-medium transition-colors ${
                        pathname === sub.to
                          ? "bg-[#f8fafc] font-semibold text-[#8f7239]"
                          : "text-[#334155] hover:bg-[#f8fafc] hover:text-[#0f172a]"
                      }`}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/team" className={linkClass}>
              Our team
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              Contact
            </NavLink>
          </div>

          {/* Right: Clean Executive Pill CTA */}
          <div className="hidden shrink-0 items-center md:flex">
            <Link
              to="/donate"
              className={`${BTN_SHIMMER_CLASS} inline-flex items-center gap-2 rounded-full bg-[#0f172a] px-6 py-2.5 text-[14.5px] font-semibold text-white shadow-[0_8px_20px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:px-7 sm:py-3 sm:text-[15.5px]`}
            >
              <HeartHandshake size={18} strokeWidth={2} className="text-[#d6be8a]" aria-hidden="true" />
              Donate Now
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              to="/donate"
              onClick={closeMenu}
              aria-hidden={menuOpen}
              tabIndex={menuOpen ? -1 : undefined}
              className={`inline-flex items-center gap-1.5 rounded-full bg-[#0f172a] px-3.5 py-1.5 text-[12px] font-semibold text-white shadow-xs transition-all duration-200 ${
                menuOpen ? "pointer-events-none scale-95 opacity-0" : "opacity-100"
              }`}
            >
              <HeartHandshake size={14} strokeWidth={2} className="text-[#d6be8a]" aria-hidden="true" />
              Donate
            </Link>
            <button
              className="flex flex-col gap-1.5 rounded-md p-2 text-[#0f172a] transition-colors hover:bg-black/5"
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span className={`h-0.5 w-6 bg-current transition-all duration-300 ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`h-0.5 w-6 bg-current transition-all duration-300 ${menuOpen ? "scale-x-0 opacity-0" : ""}`} />
              <span className={`h-0.5 w-6 bg-current transition-all duration-300 ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <div
          className={`absolute left-0 right-0 top-full flex flex-col gap-3.5 overflow-hidden border-[#e2e8f0] bg-white px-6 shadow-xl transition-all duration-300 ease-out md:hidden ${
            scrolled ? "mt-2 rounded-2xl border" : "border-b bg-[#fafaf9]"
          } ${
            menuOpen
              ? "pointer-events-auto max-h-[36rem] translate-y-0 py-6 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 border-0 py-0 opacity-0"
          }`}
        >
          <NavLink to="/" end onClick={handleHomeClick} className={({ isActive }) => `text-[16.5px] font-bold ${isActive ? "text-[#8f7239]" : "text-[#0f172a]"}`}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeMenu} className={({ isActive }) => `text-[16.5px] font-bold ${isActive ? "text-[#8f7239]" : "text-[#0f172a]"}`}>
            About
          </NavLink>

          <div>
            <button
              type="button"
              onClick={() => setInitiativesOpen((prev) => !prev)}
              className="flex w-full items-center justify-between text-[16.5px] font-bold text-[#0f172a]"
            >
              <span>Initiatives</span>
              <ChevronDown size={17} className={`transition-transform duration-200 ${initiativesOpen ? "rotate-180" : ""}`} />
            </button>
            {initiativesOpen && (
              <div className="mt-2 flex flex-col gap-2 border-l-2 border-[#8f7239]/50 pl-3.5">
                {initiativeSubLinks.map((sub) => (
                  <Link
                    key={sub.to}
                    to={sub.to}
                    onClick={closeMenu}
                    className="text-[14px] font-medium text-[#475569] hover:text-[#0f172a]"
                  >
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/team" onClick={closeMenu} className={({ isActive }) => `text-[16.5px] font-bold ${isActive ? "text-[#8f7239]" : "text-[#0f172a]"}`}>
            Our team
          </NavLink>
          <NavLink to="/contact" onClick={closeMenu} className={({ isActive }) => `text-[16.5px] font-bold ${isActive ? "text-[#8f7239]" : "text-[#0f172a]"}`}>
            Contact
          </NavLink>

          <div className="mt-2 flex flex-col gap-2.5 border-t border-[#e2e8f0] pt-4">
            <Link
              to="/donate"
              onClick={closeMenu}
              className={`${BTN_SHIMMER_CLASS} inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0f172a] px-6 py-3 text-center text-[14px] font-semibold text-white shadow-sm`}
            >
              <HeartHandshake size={17} strokeWidth={2} className="text-[#d6be8a]" aria-hidden="true" />
              Donate Now →
            </Link>
            <Link
              to="/partner"
              onClick={closeMenu}
              className="w-full rounded-full border border-[#cbd5e1] bg-white px-6 py-2.5 text-center text-[13.5px] font-semibold text-[#0f172a]"
            >
              Partner with us
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
