import { Link, useLocation } from "react-router-dom";
import { ArrowRight, Handshake } from "lucide-react";
import bawtLogo from "../../assets/bawt-navbar-logo.png";
import codeCrafterLogo from "../../assets/code-crafter-logo.png";
import ctaSaplingImg from "../../assets/cta-partner-sapling.jpg";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";

export default function Footer() {
  const { pathname } = useLocation();
  const showPartnerBanner = pathname !== "/partner";

  return (
    <section
      className={`${showPartnerBanner ? `${SECTION_SEAM_CLASS} border-t border-[#dedcd4] bg-[#eae8e1] pt-10 sm:pt-14` : "bg-white pt-6"} scroll-mt-20 text-[#0f172a]`}
      id="partner"
    >
      {showPartnerBanner && (
        <div className="relative px-4 sm:px-6">
          {/* Dark Rounded Footer Shoulder Backdrop Rising Behind Card Lower Third (Mewly Style) */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 top-[62%] rounded-t-[30px] bg-[#0f172a] sm:top-[64%] sm:rounded-t-[44px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-6xl">
            <div
              className="relative isolate grid items-center gap-6 overflow-hidden rounded-[28px] border border-[#e2e8f0]/80 bg-white px-6 pt-8 shadow-[0_24px_60px_rgba(15,23,42,0.10)] sm:rounded-[38px] sm:px-12 sm:pt-12 lg:grid-cols-[1.22fr_0.78fr] lg:px-16 lg:pt-14"
              data-reveal="scale"
            >
              {/* Left Copy */}
              <div className="relative z-10 max-w-xl pb-2 sm:pb-12 lg:pb-14">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#334155]">
                  <Handshake size={14} className="shrink-0 text-[#8f7239]" aria-hidden="true" />
                  <span>Partner With Us</span>
                </p>

                <h2 className="mt-4 text-2xl font-extrabold leading-[1.13] tracking-[-0.025em] text-[#0f172a] sm:text-4xl lg:text-[2.65rem]">
                  Let’s build change that
                  <br />
                  communities <span className="text-[#8f7239]">can own.</span>
                </h2>

                <p className="mt-3 max-w-md text-xs leading-relaxed text-[#475569] sm:mt-4 sm:text-[15.5px]">
                  Collaborating with corporates, institutions, government bodies, and grassroots collectives.
                </p>

                <div className="mt-6 sm:mt-7">
                  <Link
                    className={`${BTN_SHIMMER_CLASS} group inline-flex items-center gap-2.5 rounded-full bg-[#0f172a] px-6 py-3 text-xs font-semibold text-white shadow-[0_10px_24px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b] sm:px-7 sm:py-3.5 sm:text-[14px]`}
                    to="/partner"
                  >
                    Partner With Us
                    <ArrowRight
                      size={15}
                      className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>

              {/* Right Cutout Image Anchored Cleanly to Bottom Edge of White Card */}
              <div
                className="relative z-10 flex items-end justify-center self-end lg:justify-center"
                data-reveal="right"
                style={{ transitionDelay: "120ms" }}
              >
                <img
                  src={ctaSaplingImg}
                  alt="Hands cradling a thriving young green sapling in a woven jute pot"
                  className="max-h-[230px] w-auto object-contain object-bottom mix-blend-multiply sm:max-h-[300px] lg:max-h-[345px]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <footer
        className={`relative isolate overflow-hidden bg-[#0f172a] text-white ${
          showPartnerBanner
            ? "pt-8 sm:pt-12"
            : "rounded-t-[30px] pt-6 sm:rounded-t-[44px] sm:pt-10"
        }`}
      >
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
                <span className="text-[#d6be8a]">Welfare Trust</span>
              </span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-slate-300 sm:text-[15px]">
              A community-led welfare trust working for sustainable development, inclusion and local opportunity.
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:mt-4 sm:text-sm">Registered Trust · 2023<br />Reg. No. 136/2023</p>
          </div>

          <div data-reveal style={{ transitionDelay: "70ms" }}>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#d6be8a] sm:mb-5 sm:text-xs sm:tracking-[.18em]">Quick links</h3>
            <ul className="space-y-1.5 text-xs text-slate-300 sm:space-y-2.5 sm:text-sm">
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Home</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/about"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>About us</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Our initiatives</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/team"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Our team</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/partner"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Partner with us</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/donate"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Donate now</Link></li>
            </ul>
          </div>

          <div data-reveal style={{ transitionDelay: "140ms" }}>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#d6be8a] sm:mb-5 sm:text-xs sm:tracking-[.18em]">Our focus</h3>
            <ul className="space-y-1.5 text-xs text-slate-300 sm:space-y-2.5 sm:text-sm">
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/agriculture"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Agriculture & farmer support</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/environment"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Environment & sustainability</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/empowerment"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Women & youth empowerment</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/education"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Education & skill development</Link></li>
              <li><Link className="group inline-flex items-center gap-2 transition-colors hover:text-white" to="/activities/healthcare"><span className="text-[#d6be8a] transition-transform duration-300 group-hover:translate-x-1">›</span>Healthcare & social welfare</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1" data-reveal style={{ transitionDelay: "210ms" }}>
            <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[.16em] text-[#d6be8a] sm:mb-5 sm:text-xs sm:tracking-[.18em]">Contact us</h3>
            <div className="space-y-3 text-xs sm:space-y-4 sm:text-sm">
              <div className="group flex items-start gap-3 text-slate-300">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-white/[0.06] text-[#d6be8a] transition-transform duration-300 group-hover:scale-105" aria-hidden="true">@</span>
                <div>
                  <span className="mb-1 block text-xs text-slate-400">Email support</span>
                  <a className="block transition-colors hover:text-white" href="mailto:trust.bawt@gmail.com">trust.bawt@gmail.com</a>
                  <a className="mt-0.5 block transition-colors hover:text-white" href="mailto:trust.bawt@outlook.com">trust.bawt@outlook.com</a>
                </div>
              </div>
              <a
                className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-white"
                href="https://www.brothersandassociates.in"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-white/[0.06] text-[#d6be8a] transition-transform duration-300 group-hover:scale-105" aria-hidden="true">↗</span>
                <span><span className="mb-1 block text-xs text-slate-400">Website</span>brothersandassociates.in</span>
              </a>
              <a
                className="group flex items-start gap-3 text-xs text-slate-300 transition-colors hover:text-white sm:text-sm"
                href="https://www.google.com/maps/search/?api=1&query=26.931198076635923,80.93134457544005"
                target="_blank"
                rel="noopener noreferrer"
                title="View location on Google Maps"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-md bg-white/[0.06] text-[#d6be8a] transition-transform duration-300 group-hover:scale-105" aria-hidden="true">⌖</span>
                <span>
                  <span className="mb-1 block text-xs text-slate-400">
                    Registered office <span className="text-[#d6be8a] opacity-80 group-hover:opacity-100">· Map ↗</span>
                  </span>
                  <span className="underline-offset-4 group-hover:underline">
                    23 Mahfooz Nagar, Near SBI Bhitauli Sitapur Rd, Lucknow, Uttar Pradesh 226013
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
        </div>

        <div className="border-t border-white/10 bg-[#0b1324] px-5">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 py-5 text-center md:flex-row md:text-left">
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} Brothers & Associates Welfare Trust. All rights reserved.</p>
            <p className="text-xs text-slate-400">Inspire <span className="text-[#d6be8a]">·</span> Transform <span className="text-[#d6be8a]">·</span> Empower</p>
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
