import bawtLogo from "../../assets/bawt-navbar-logo.png";
import workshopImage from "../../assets/image-3.jpeg";
import womenImage from "../../assets/image-5.jpeg";
import meetingImage from "../../assets/image-6.jpeg";

const experts = [
  {
    name: "Seema Parveen",
    role: "Economist, Educator, Nutrition Trainer & Career Ideas Designer",
  },
  {
    name: "Aksa Nasir",
    role: "Young IT Entrepreneur, Software Developer & Growth Specialist",
  },
  {
    name: "Dr. Subhasis Bhattacharjya",
    role: "M.Sc. (Ag), Ph.D. Agronomy; Retd. General Manager, State Bank of India",
  },
  {
    name: "J.P. Singh",
    role: "PG in Agriculture, Senior Agri-Journalist for TV; 25+ years experience",
  },
];

const gallery = [
  { src: workshopImage, alt: "Community members attending a training programme" },
  { src: womenImage, alt: "Women participating in a welfare programme" },
  { src: meetingImage, alt: "Trust members discussing programme plans" },
];

export default function Team() {
  return (
    <section className="overflow-hidden bg-[#f7faf8] py-10 md:py-24" id="team">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        
        {/* Top Section: Header & Logo */}
        <div className="mb-6 flex flex-col-reverse items-start justify-between gap-3 md:mb-12 md:gap-6 lg:flex-row lg:items-end">
          <div data-reveal>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#f2cf45]"></span>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#176f4e]">
                Leadership & expertise
              </p>
            </div>
            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl">
              Meet the <span className="text-[#176f4e]">Visionaries.</span>
            </h2>
          </div>
          <img
            className="h-16 w-auto object-contain opacity-80 mix-blend-multiply md:h-24 lg:h-32"
            src={bawtLogo}
            alt="Brothers and Associates Welfare Trust"
            data-reveal
          />
        </div>

        {/* Chief Trustee Highlight (Premium Dark Card) */}
        <div className="relative mb-8 overflow-hidden rounded-2xl bg-[#073f2b] p-5 shadow-lg md:mb-16 md:rounded-3xl md:p-12 md:shadow-2xl" data-reveal>
          <div className="absolute -right-10 -top-10 h-64 w-64 rounded-full bg-[#f2cf45]/10 blur-3xl"></div>
          <div className="absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-[#176f4e]/50 blur-2xl"></div>
          
          <div className="relative z-10 grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f2cf45] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#073f2b] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#073f2b] opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#073f2b]"></span>
              </span>
              Chief Trustee & Treasurer
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white sm:text-4xl">Asif Riaz</h3>
              <p className="mt-2 text-sm font-medium leading-relaxed text-[#a4c9b3] sm:text-base md:max-w-3xl">
                Plant Pathologist, Experts in Agri & Rural Marketing Digital
                Empowerment of Farming Communities
              </p>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-8 md:mb-16">
          <h3 className="mb-4 text-xl font-bold tracking-tight text-[#12392d] md:mb-8 md:text-3xl" data-reveal>
            A Team of Experts with Proven Experience
          </h3>
          <div className="grid grid-cols-2 gap-2 md:gap-5">
            {experts.map((expert, index) => (
              <article
                key={expert.name}
                className="group relative overflow-hidden rounded-xl border border-[#e3ece5] bg-white p-3 md:rounded-2xl md:p-8 md:transition-all md:duration-300 md:hover:-translate-y-1.5 md:hover:border-[#176f4e]/30 md:hover:shadow-xl"
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                {/* Number Background Fixed */}
                <span className="absolute right-4 top-4 text-6xl font-black text-[#176f4e]/10 transition-all duration-500 group-hover:text-[#176f4e]/20 group-hover:-translate-y-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                
                <div className="relative z-10 flex flex-col h-full justify-between gap-4">
                  <div>
                    <h4 className="text-sm font-bold leading-tight text-[#12392d] md:text-xl md:transition-colors md:duration-300 md:group-hover:text-[#176f4e]">
                      {expert.name}
                    </h4>
                    <div className="mt-3 h-1 w-8 rounded-full bg-[#f2cf45] transition-all duration-300 group-hover:w-16"></div>
                  </div>
                  <p className="line-clamp-3 text-[11px] leading-relaxed text-[#596a60] md:line-clamp-none md:text-sm">
                    {expert.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Paragraph & Gallery Section */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          
          {/* Left Text Content */}
          <div data-reveal className="flex flex-col justify-center">
            <p className="text-base leading-relaxed text-[#40564b]">
              Our trust is backed by an elite consortium of domain experts drawn from
              prestigious academic institutions, corporate leadership circles,
              top-tier government bodies, and seasoned retired professionals. This
              diverse pool is strategically tailored to deliver high-impact training,
              workshops, and mentorship.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#40564b]">
              By equipping farmers, youth, and women with specialised skills, we drive the scalable, self-sustaining models needed for long-term business sustainability.
            </p>
            
            <div className="mt-10 border-t border-[#cfdfd3] pt-8">
              <h3 className="text-3xl font-bold leading-tight text-[#12392d] sm:text-4xl">
                Let&apos;s create change that communities can own.
              </h3>
              
              {/* Premium Button Upgrade */}
              <button className="group relative mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#073f2b] px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#176f4e] hover:shadow-[0_8px_30px_rgb(7,63,43,0.3)] hover:-translate-y-1">
                <span className="absolute inset-0 flex h-full w-full -translate-x-full items-center justify-center bg-[#f2cf45] text-[#073f2b] duration-500 group-hover:translate-x-0 ease-out">
                   Let's Connect
                </span>
                <span className="relative flex items-center gap-2 group-hover:text-transparent transition-colors duration-300">
                  Partner with us <span className="text-lg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </span>
              </button>
            </div>
          </div>

          {/* Right Gallery (Bento Grid Style) */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[400px] sm:h-[500px]" data-reveal>
            {/* Big Image Top Left */}
            <div className="row-span-2 relative overflow-hidden rounded-2xl border-4 border-white shadow-lg group">
              <img 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src={gallery[0].src} 
                alt={gallery[0].alt} 
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
            </div>
            
            {/* Top Right Image */}
            <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-lg group">
              <img 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src={gallery[1].src} 
                alt={gallery[1].alt} 
              />
            </div>
            
            {/* Bottom Right Image */}
            <div className="relative overflow-hidden rounded-2xl border-4 border-white shadow-lg group">
              <img 
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" 
                src={gallery[2].src} 
                alt={gallery[2].alt} 
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}