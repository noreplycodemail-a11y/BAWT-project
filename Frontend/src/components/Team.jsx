const team = [
  ["Seema Parveen", "Economist, Educator & Nutrition Trainer", "/assets/team/seema.jpg"],
  ["Aksa Nasir", "IT Entrepreneur & Agri-Business Growth Specialist", "/assets/team/aksa.jpg"],
  ["Dr. Subhasis Bhattacharjya", "Ph.D. Agronomy · Retd. General Manager, SBI", "/assets/team/subhasis.jpg"],
  ["J.P. Singh", "Senior Agri-Journalist · 25+ years experience", "/assets/team/jp.jpg"],
];

export default function Team() {
  return (
    <section className="border-b border-[#dfe9e1] bg-[#f4f8f5] py-16 md:py-24 overflow-hidden" id="team">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        
        {/* Header Section */}
        <div className="mb-12 grid gap-4 md:grid-cols-[1.4fr_.6fr] md:items-end">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]">
              <span className="h-0.5 w-7 bg-[#f2cf45]"></span> Leadership & expertise
            </p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#12392d] sm:text-5xl lg:text-6xl">
              Experience with purpose.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#596a60] md:justify-self-end md:text-base" data-reveal>
            A multidisciplinary team connecting agriculture, education, technology and institutional leadership.
          </p>
        </div>

        {/* Chief Trustee Highlight */}
        <div className="mb-12 grid gap-6 rounded-2xl border border-[#dce9df] bg-white p-6 sm:grid-cols-[auto_1fr] sm:items-center md:p-8 shadow-sm hover:shadow-md transition-shadow duration-300" data-reveal>
          <div className="w-fit rounded-full border border-[#176f4e]/20 bg-[#f1f7f2] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#176f4e]">
            Chief Trustee & Treasurer
          </div>
          <div>
            <h3 className="text-2xl font-bold text-[#12392d] sm:text-3xl">Asif Riaz</h3>
            <p className="mt-2 text-sm text-[#596a60]">Plant Pathologist · Agri & Rural Marketing · Digital Empowerment</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map(([name, role, img], index) => (
            <article
              key={name}
              className="group overflow-hidden rounded-2xl border border-[#d7e4da] bg-white p-1.5 shadow-md transition duration-300 hover:-translate-y-1 hover:border-[#9fbea8] hover:shadow-xl"
              data-reveal
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[0.9rem] bg-[#e6e9df]">
                <img
                  src={img} 
                  alt={name} 
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => { 
                    e.target.style.display = 'none'; 
                    e.target.parentElement.classList.add('flex', 'items-center', 'justify-center', 'bg-gradient-to-br', 'from-[#e6e9df]', 'to-[#cbd8cf]');
                    const span = document.createElement('span');
                    span.className = "text-[#176f4e]/20 text-5xl font-black tracking-widest uppercase";
                    span.innerText = "Photo";
                    e.target.parentElement.appendChild(span);
                  }} 
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-[#052d20] via-[#073f2b]/60 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100"></div>
                <span className="absolute left-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/90 text-sm font-bold tracking-wide text-[#176f4e] shadow-sm backdrop-blur-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="absolute bottom-0 left-0 w-full p-5 text-white transition-transform duration-300 group-hover:translate-y-0 sm:p-6">
                  <h3 className="text-xl sm:text-2xl font-bold leading-tight">{name}</h3>
                  <div className="mt-3 h-1 w-8 bg-[#f2cf45] transition-all duration-300 group-hover:w-16"></div>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-200 line-clamp-2">
                    {role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}