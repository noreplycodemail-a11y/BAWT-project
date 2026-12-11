const initiatives = [
  ["image-4.jpeg", "Farmer capacity building"],
  ["image-5.jpeg", "Community skills & livelihoods"],
  ["image-6.jpeg", "Expert-led workshops"],
];

export default function Impact() {
  return (
    <section className="border-y border-[#eee8d7] bg-[#faf8f0] py-16 text-[#12392d] md:py-24" id="impact">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mb-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]"><span className="h-0.5 w-7 bg-[#f2cf45]"></span> Our initiatives</p>
            <h2 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Driving change across<br />communities.</h2>
            <p className="mt-2 text-sm text-[#596a60]">Skills, opportunity and local action for a more progressive society.</p>
          </div>
          <a className="inline-flex items-center gap-3 rounded-full border border-[#176f4e]/30 px-4 py-2 text-xs font-semibold text-[#176f4e] transition hover:border-[#176f4e] hover:bg-[#176f4e] hover:text-white" data-reveal href="#team">Meet our experts <span>↗</span></a>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {initiatives.map(([image, title], index) => (
            <article className="group overflow-hidden rounded-2xl border border-[#e8eee9] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg" data-reveal key={image} style={{ transitionDelay: `${index * 100}ms` }}>
              <div className="overflow-hidden">
                <img className="h-52 w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]" src={`/assets/${image}`} alt={title} />
              </div>
              <div className="flex items-center justify-between gap-2 px-5 py-4">
                <h3 className="text-sm font-semibold text-[#12392d]">{title}</h3>
                <span className="shrink-0 text-xs font-semibold text-[#176f4e] transition-transform duration-300 group-hover:translate-x-1">Our work</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
