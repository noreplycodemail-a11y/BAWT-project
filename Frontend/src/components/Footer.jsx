import bawtLogo from "../../assets/bawt-navbar-logo.png";
import codeCrafterLogo from "../../assets/code-crafter-logo.png";

export default function Footer() {
  return (
    <section className="border-t border-[#eee8d7] bg-[#faf8f0] pt-12 text-[#12392d]" id="partner">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="partner-cta flex min-h-[280px] flex-col items-start justify-center gap-6 rounded-3xl bg-[#073f2b] px-6 py-12 text-white sm:flex-row sm:items-center sm:justify-between sm:px-10 md:px-14" data-reveal>
          <div>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#d0e6d6]"><span className="h-0.5 w-7 bg-[#f2cf45]"></span> Partner with us</p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Let’s create change<br />that communities can own.</h2>
          </div>
          <a className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#f2cf45] px-5 text-sm font-bold text-[#12392d] transition duration-300 hover:-translate-y-0.5 hover:bg-[#e9bd2d] hover:shadow-lg" href="mailto:trust.bawt@gmail.com">
            Start a conversation <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">↗</span>
          </a>
        </div>
      </div>

      <footer className="site-footer mt-10 border-t-[3px] border-[#f2cf45] bg-[#073f2b] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 md:px-8 lg:grid-cols-[1.15fr_.85fr_1.1fr_1.1fr] lg:gap-8 lg:px-10">
          <div data-reveal>
            <div className="mb-5 flex items-center gap-3">
              <img
                className="h-16 w-auto object-contain md:h-20"
                src={bawtLogo}
                alt="Brothers & Associates Welfare Trust"
              />
              <span className="text-lg font-bold leading-[1.15] tracking-tight text-white md:text-xl">
                Brothers & Associates<br />
                <span className="text-[#4ade80]">Welfare Trust</span>
              </span>
            </div>
            <p className="max-w-xs text-[15px] leading-relaxed text-slate-300">
              A community-led welfare trust working for sustainable development, inclusion and local opportunity.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">Registered Trust · 2023<br />Reg. No. 136/2023</p>
          </div>

          <div data-reveal>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#f2cf45]">Quick links</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#top"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Home</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#about"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>About us</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#focus-title"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Focus areas</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#impact"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Our initiatives</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#team"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Our team</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#partner"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Partner with us</a></li>
            </ul>
          </div>

          <div data-reveal>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#f2cf45]">Our focus</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#focus-title"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Agriculture & farmer support</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#focus-title"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Environment & sustainability</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#focus-title"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Women & youth empowerment</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#focus-title"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Education & skill development</a></li>
              <li><a className="group inline-flex items-center gap-2 transition-colors hover:text-white" href="#focus-title"><span className="text-[#f2cf45] transition-transform group-hover:translate-x-1">›</span>Healthcare & social welfare</a></li>
            </ul>
          </div>

          <div data-reveal>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-[#f2cf45]">Contact us</h3>
            <div className="space-y-4 text-sm">
              <a className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-white" href="mailto:trust.bawt@gmail.com">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#0d5037] text-[#f2cf45]" aria-hidden="true">@</span>
                <span><span className="mb-1 block text-xs text-slate-400">Email support</span>trust.bawt@gmail.com</span>
              </a>
              <a className="group flex items-start gap-3 text-slate-300 transition-colors hover:text-white" href="https://www.brothersandassociates.in">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#0d5037] text-[#f2cf45]" aria-hidden="true">↗</span>
                <span><span className="mb-1 block text-xs text-slate-400">Website</span>brothersandassociates.in</span>
              </a>
              <div className="flex items-start gap-3 text-sm text-slate-300">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#0d5037] text-[#f2cf45]" aria-hidden="true">⌖</span>
                <span><span className="mb-1 block text-xs text-slate-400">Registered office</span>23 Mahfooz Nagar, Near SBI Bhitauli Sitapur Rd, Lucknow, Uttar Pradesh 226013</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#052d20]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-5 text-center md:flex-row md:px-8 md:text-left lg:px-10">
            <p className="text-xs text-slate-400">© {new Date().getFullYear()} Brothers & Associates Welfare Trust. All rights reserved.</p>
            <p className="text-xs text-slate-400">Inspire <span className="text-[#f2cf45]">·</span> Transform <span className="text-[#f2cf45]">·</span> Empower</p>
            <a 
  href="https://codecrafter.co.in/" 
  target="_blank" 
  rel="noopener noreferrer"
  className="flex items-center gap-3 hover:opacity-80 transition-opacity"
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
