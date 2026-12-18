import { Link, useLocation } from "react-router-dom";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import codeCrafterLogo from "../../assets/code-crafter-logo.png";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS, SPOTLIGHT_CARD_CLASS, handleSpotlightMove } from "../utils/motion";

export default function Footer() {
  const { pathname } = useLocation();
  const showPartnerBanner = pathname !== "/partner";

  return (
    <section
      className={`${showPartnerBanner ? `${SECTION_SEAM_CLASS} border-t-2 border-[#e2e8f0] bg-white pt-16` : ""} scroll-mt-20 text-[#0f172a]`}
      id="partner"
    >
      {showPartnerBanner && (
        <div className="px-4 sm:px-5">
          <div className="mx-auto max-w-7xl">
            <div
            className={`${SPOTLIGHT_CARD_CLASS} relative isolate flex flex-col items-start justify-center gap-4 overflow-hidden rounded-lg bg-[#111c33] [background-image:radial-gradient(ellipse_at_86%_18%,rgb(242_207_69/16%),transparent_34%),linear-gradient(115deg,#111c33_0%,#1a2b4c_58%,#233b66_100%)] px-4 py-6 text-white shadow-2xl before:pointer-events-none before:absolute before:-top-44 before:-right-28 before:z-0 before:aspect-square before:w-[30rem] before:rounded-full before:border before:border-[#f2cf45]/30 before:shadow-[0_0_0_1.5rem_rgb(242_207_69/6%),0_0_0_3rem_rgb(242_207_69/4%),0_0_0_6rem_rgb(242_207_69/2%)] before:animate-[ring-breathe_12s_ease-in-out_infinite] sm:min-h-[280px] sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-10 sm:py-12 md:px-14`}
            data-reveal="scale"
            style={{ "--spotlight-color": "rgb(242 207 69 / 14%)" }}
            onPointerMove={(e) => handleSpotlightMove(e)}
          >
            <div className="relative z-10 max-w-2xl">
              <p className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#e2e8f0] sm:mb-3 sm:text-xs">
                <span className="h-0.5 w-6 bg-[#f2cf45] sm:w-7" data-reveal="line"></span> Partner with us
              </p>
              <h2 className="text-xl font-bold leading-[1.2] tracking-tight sm:text-5xl sm:leading-tight">
                Let’s create change<br />that communities can own.
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:mt-3 sm:text-base">
                Collaborating with corporates, institutions, government bodies, and grassroots collectives.
              </p>
            </div>
            <Link
              className={`${BTN_SHIMMER_CLASS} group relative z-10 inline-flex min-h-9 shrink-0 items-center gap-2 rounded-full bg-[#f2cf45] px-4 text-xs font-bold text-[#0b1324] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fde047] hover:shadow-[0_14px_30px_rgb(242,207,69,0.35)] sm:min-h-12 sm:gap-3 sm:px-6 sm:text-sm`}
              to="/partner"
            >
             Partner with us{" "}
              <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
            </Link>
          </div>
          </div>
        </div>
      )}

      <footer className={`relative isolate ${showPartnerBanner ? "mt-8 sm:mt-10" : ""} overflow-hidden border-t-[3px] border-[#f2cf45] bg-[#111c33] [background-image:radial-gradient(ellipse_at_78%_0%,rgb(242_207_69/14%),transparent_42%),linear-gradient(115deg,#111c33_0%,#0b1324_58%,#1a2b4c_100%)] text-white before:pointer-events-none before:absolute before:-top-[19rem] before:-right-48 before:-z-10 before:aspect-square before:w-[42rem] before:rounded-full before:border before:border-white/[0.07] before:shadow-[0_0_0_2rem_rgb(255_255_255/2%),0_0_0_5rem_rgb(255_255_255/2%)] before:animate-[ring-breathe_16s_ease-in-out_infinite_reverse]`}>
        <div className="px-4 sm:px-5">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 py-8 sm:gap-10 sm:py-12 lg:grid-cols-[1.15fr_.85fr_1.1fr_1.1fr] lg:gap-8">
          <div className="col-span-2 lg:col-span-1" data-reveal>
            <div className="mb-3 flex items-center gap-2.5 sm:mb-5 sm:gap-3">
              <img
                className="h-12 w-auto object-contain transition-transform duration-300 hover:scale-105 sm:h-16 md:h-20"
                src={bawtLogo}
                alt="Brothers & Associates Welfare Trust"
              />
              <span className="text-base font-bold leading-[1.15] tracking-tight text-white sm:text-lg md:text-xl">
                Brothers & Associates<br />
                <span className="text-[#f2cf45]">Welfare Trust</span>
              </span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-slate-300 sm:text-[15px]">
              A community-led welfare trust working for sustainable development, inclusion and local opportunity.
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:mt-4 sm:text-sm">Registered Trust · 2023<br />Reg. No. 136/2023</p>
          </div>

          <div data-reveal style={{ transitionDelay: "70ms" }}>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#f2cf45] sm:mb-5 sm:text-xs sm:tracking-[.18em]">Quick links</h3>
            <ul className="space-y-1.5 text-xs text-slate-300 sm:space-y-2.5 sm:text-sm">
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Home</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/about"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>About us</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Our initiatives</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/team"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Our team</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/partner"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Partner with us</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/donate"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Donate now</Link></li>
            </ul>
          </div>

          <div data-reveal style={{ transitionDelay: "140ms" }}>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#f2cf45] sm:mb-5 sm:text-xs sm:tracking-[.18em]">Our focus</h3>
            <ul className="space-y-1.5 text-xs text-slate-300 sm:space-y-2.5 sm:text-sm">
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/agriculture"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Agriculture & farmer support</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/environment"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Environment & sustainability</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/empowerment"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Women & youth empowerment</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/education"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Education & skill development</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/healthcare"><span className="text-[#f2cf45] transition-transform duration-300 group-hover:translate-x-1">›</span>Healthcare & social welfare</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1" data-reveal style={{ transitionDelay: "210ms" }}>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#f2cf45] sm:mb-5 sm:text-xs sm:tracking-[.18em]">Contact us</h3>
            <div className="space-y-3 text-xs sm:space-y-4 sm:text-sm">
              <div className="group flex items-start gap-3 text-slate-300">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-[#1a2b4c] text-[#f2cf45] transition-transform duration-300 group-hover:scale-110" aria-hidden="true">@</span>
                <div>
                  <span className="mb-1 block text-xs text-slate-400">Email support</span>
                  <a className="block transition-colors hover:text-white" href="mailto:trust.bawt@gmail.com">trust.bawt@gmail.com</a>
                  <a className="mt-0.5 block transition-colors hover:text-white" href="mailto:trust.bawt@outlook.com">trust.bawt@outlook.com</a>
                </div>
              </div>
              <a className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-white" href="https://www.brothersandassociates.in">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-[#1a2b4c] text-[#f2cf45] transition-transform duration-300 group-hover:scale-110" aria-hidden="true">↗</span>
                <span><span className="mb-1 block text-xs text-slate-400">Website</span>brothersandassociates.in</span>
              </a>
              <div className="group flex items-start gap-3 text-sm text-slate-300">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-[#1a2b4c] text-[#f2cf45]" aria-hidden="true">⌖</span>
                <span><span className="mb-1 block text-xs text-slate-400">Registered office</span>23 Mahfooz Nagar, Near SBI Bhitauli Sitapur Rd, Lucknow, Uttar Pradesh 226013</span>
              </div>
            </div>
          </div>
        </div>
        </div>

        <div className="border-t border-white/10 bg-[#0f172a] px-5">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 py-5 text-center md:flex-row md:text-left">
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} Brothers & Associates Welfare Trust. All rights reserved.</p>
            <p className="text-xs text-slate-400">Inspire <span className="text-[#f2cf45]">·</span> Transform <span className="text-[#f2cf45]">·</span> Empower</p>
            <a
              href="https://codecrafter.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition-opacity hover:opacity-80"
            >
              <span className="text-xs text-slate-400">Designed & developed by</span>
              <img className="h-8 w-auto object-contain" src={codeCrafterLogo} alt="Code Crafter Web Solutions" />
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
