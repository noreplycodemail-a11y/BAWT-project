import { useState, useEffect } from "react";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import { BTN_SHIMMER_CLASS, useActiveSection } from "../utils/motion";

const sectionIds = ["top", "about", "impact", "team", "partner"];

const navLinks = [
  { id: "top", href: "#top", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "impact", href: "#impact", label: "Our activities" },
  { id: "team", href: "#team", label: "Our team" },
  { id: "partner", href: "#partner", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* =========================================
          1. TOP BAR (Deep Forest Green)
          ========================================= */}
      <div className="w-full bg-[#073b27] px-5 text-[12px] font-medium text-white/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 py-1.5">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5 shrink-0 text-[#ecc244]" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
              <span>Section 8 non-profit · CSR-1 registered</span>
            </div>

            <span className="hidden h-3.5 w-px bg-white/25 sm:inline-block" aria-hidden="true"></span>

            <div className="flex items-center gap-1.5">
              <svg className="h-3.5 w-3.5 shrink-0 text-[#ecc244]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:trust.bawt@gmail.com" className="transition-colors hover:text-[#ecc244]">
                trust.bawt@gmail.com
              </a>
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="text-xs text-white/75">Follow us:</span>
            <div className="flex items-center gap-2.5 text-white/90">
              <a href="#partner" aria-label="Facebook" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#ecc244]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>
              </a>
              <a href="#partner" aria-label="X" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#ecc244]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
              <a href="#partner" aria-label="YouTube" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#ecc244]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
              </a>
              <a href="#partner" aria-label="LinkedIn" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#ecc244]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14m-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" /></svg>
              </a>
              <a href="#partner" aria-label="Instagram" className="transition-all duration-200 hover:-translate-y-0.5 hover:text-[#ecc244]">
                <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 011.25 1.25A1.25 1.25 0 0117.25 8 1.25 1.25 0 0116 6.75a1.25 1.25 0 011.25-1.25M12 7a5 5 0 015 5 5 5 0 01-5 5 5 5 0 01-5-5 5 5 0 015-5m0 2a3 3 0 00-3 3 3 3 0 003 3 3 3 0 003-3 3 3 0 00-3-3z" /></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================
          2. MAIN NAVBAR (Sticky + Crisp White)
          ========================================= */}
      <header
        className={`sticky top-0 z-50 w-full bg-[#fcfcf9] px-5 transition-all duration-300 ${
          scrolled
            ? "border-b border-[#dfe9e1] py-1.5 shadow-[0_10px_30px_rgb(7,59,39,0.08)]"
            : "border-b border-[#e8eee9] py-2"
        }`}
      >
        <nav className="relative mx-auto flex max-w-7xl items-center justify-between" aria-label="Main navigation">
          <a className="group flex shrink-0 items-center gap-2.5" href="#top">
            <img
              className="h-10 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 md:h-11"
              src={bawtLogo}
              alt="Brothers & Associates Welfare Trust"
            />
            <span className="text-[15px] font-bold leading-[1.12] tracking-tight text-[#0f2e24] md:text-[16px]">
              Brothers & Associates<br />
              <span className="text-[#176f4e] transition-colors duration-300 group-hover:text-[#059669]">Welfare Trust</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 md:flex lg:gap-9">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-active={isActive}
                  className={`relative py-1 text-[14px] font-semibold transition-colors duration-300 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-gradient-to-r after:from-[#059669] after:to-[#eab308] after:transition-transform after:duration-300 after:ease-[cubic-bezier(0.22,1,0.36,1)] hover:after:scale-x-100 data-[active=true]:after:scale-x-100 lg:text-[15px] ${
                    isActive ? "text-[#176f4e]" : "text-[#1e293b] hover:text-[#176f4e]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <a
              href="#partner"
              className={`${BTN_SHIMMER_CLASS} group inline-flex items-center gap-2 rounded-full bg-[#ecc244] px-6 py-2.5 text-[14px] font-bold text-[#0f2e24] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#f2cf45] hover:shadow-md`}
            >
              Partner with us
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">→</span>
            </a>
          </div>

          <button
            className="flex flex-col gap-1.5 rounded-md p-2 text-[#0f2e24] transition-colors hover:bg-gray-200/50 md:hidden"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`h-0.5 w-7 bg-current transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`h-0.5 w-7 bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`}></span>
            <span className={`h-0.5 w-7 bg-current transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </button>

          <div
            className={`absolute -left-5 top-full flex w-[calc(100%+2.5rem)] flex-col gap-4 overflow-hidden border-b border-gray-200 bg-[#fcfcf9] px-6 shadow-xl transition-all duration-300 ease-out md:hidden ${
              menuOpen
                ? "pointer-events-auto max-h-96 translate-y-0 py-6 opacity-100"
                : "pointer-events-none max-h-0 -translate-y-2 border-b-0 py-0 opacity-0"
            }`}
          >
            {navLinks.map((item) => (
              <a
                key={item.id}
                className={`text-[16px] font-bold transition-colors ${
                  activeSection === item.id ? "text-[#176f4e]" : "text-[#0f2e24]"
                }`}
                href={item.href}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}

            <div className="mt-2 flex flex-col gap-3 border-t border-gray-200 pt-5">
              <a
                href="#partner"
                onClick={closeMenu}
                className={`${BTN_SHIMMER_CLASS} w-full rounded-full bg-[#ecc244] px-6 py-3 text-center text-[15px] font-bold text-[#0f2e24] shadow-sm`}
              >
                Partner with us →
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
