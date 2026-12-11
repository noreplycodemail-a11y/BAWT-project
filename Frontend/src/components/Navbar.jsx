import { useState, useEffect } from "react";
import bawtLogo from "../../assets/bawt-navbar-logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* =========================================
          1. TOP BAR (Dark Green Background)
          ========================================= */}
      <div className="w-full bg-[#0f2e24] border-b border-emerald-900/20 text-[13px] md:text-sm font-medium text-white/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 px-4 md:px-8 py-2.5">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#eab308]" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
              </svg>
              <span>Section 8 non-profit · CSR-1 registered ·</span>
            </div>

            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-[#eab308]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <a href="mailto:trust.bawt@gmail.com" className="hover:text-white transition-colors">
                trust.bawt@gmail.com
              </a>
            </div>
          </div>

          <div
            className="hidden md:flex bg-black text-white px-8 py-2.5 h-full items-center"
            style={{ clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0% 100%)" }}
          >
            <span className="tracking-wide ml-4 text-[13px]">Welcome to Brothers & Associates Welfare Trust</span>
          </div>
        </div>
      </div>

      {/* =========================================
          2. MAIN NAVBAR (Fix rahega)
          ========================================= */}
      <header
        className={`sticky top-0 z-50 w-full bg-[#f8f6ed] transition-all duration-300 ${
          scrolled ? "shadow-md py-1" : "py-2 border-b border-gray-200/60"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 md:px-8 relative" aria-label="Main navigation">
          <a className="group flex items-center gap-3 shrink-0" href="#top">
            <img
              className="h-12 w-auto shrink-0 object-contain md:h-14"
              src={bawtLogo}
              alt="Logo"
            />
            <span className="text-base font-bold leading-[1.15] tracking-tight text-[#0f2e24] md:text-[17px]">
              Brothers & Associates<br />
              <span className="text-[#059669]">Welfare Trust</span>
            </span>
          </a>

          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center gap-8 lg:gap-10">
            <a className="text-[15px] font-semibold text-[#1e293b] hover:text-[#059669] transition-colors" href="#top">Home</a>
            <a className="text-[15px] font-semibold text-[#1e293b] hover:text-[#059669] transition-colors" href="#about">About</a>
            <a className="text-[15px] font-semibold text-[#1e293b] hover:text-[#059669] transition-colors" href="#impact">Our activities</a>
            <a className="text-[15px] font-semibold text-[#1e293b] hover:text-[#059669] transition-colors" href="#team">Our team</a>
          </div>

          <div className="hidden md:flex items-center gap-4 shrink-0">
            <a
              href="#partner"
              className="rounded-full bg-[#eab308] px-6 py-2.5 text-[14px] font-bold text-[#0f2e24] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#facc15] hover:shadow-md"
            >
              Partner with us ↗
            </a>
          </div>

          <button
            className="flex flex-col gap-1.5 rounded-md p-2 text-[#0f2e24] transition-colors hover:bg-gray-200/50 md:hidden"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`h-0.5 w-7 bg-current transition-all ${menuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`h-0.5 w-7 bg-current transition-all ${menuOpen ? "opacity-0" : ""}`}></span>
            <span className={`h-0.5 w-7 bg-current transition-all ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </button>

          <div
            className={`absolute left-0 top-full w-full flex-col gap-5 border-b border-gray-200 bg-[#f8f6ed] px-6 py-6 shadow-xl transition-all md:hidden ${
              menuOpen ? "flex" : "hidden"
            }`}
          >
            <a className="text-[16px] font-bold text-[#0f2e24]" href="#top" onClick={closeMenu}>Home</a>
            <a className="text-[16px] font-bold text-[#0f2e24]" href="#about" onClick={closeMenu}>About</a>
            <a className="text-[16px] font-bold text-[#0f2e24]" href="#impact" onClick={closeMenu}>Our activities</a>
            <a className="text-[16px] font-bold text-[#0f2e24]" href="#team" onClick={closeMenu}>Our team</a>

            <div className="flex flex-col gap-3 mt-4 border-t border-gray-200 pt-5">
              <a href="#partner" onClick={closeMenu} className="w-full text-center rounded-full bg-[#eab308] px-6 py-3 text-[15px] font-bold text-[#0f2e24] shadow-sm">
                Partner with us ↗
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
