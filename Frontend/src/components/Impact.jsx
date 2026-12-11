import farmerImage from "../../assets/image-4.jpeg";
import communityImage from "../../assets/image-5.jpeg";
import workshopImage from "../../assets/image-6.jpeg";

const initiatives = [
  [farmerImage, "Farmer capacity building"],
  [communityImage, "Community skills & livelihoods"],
  [workshopImage, "Expert-led workshops"],
];

export default function Impact() {
  return (
    <section className="border-y border-[#eee8d7] bg-[#faf8f0] py-10 text-[#12392d] md:py-24" id="impact">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10">
        <div className="mb-7 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div data-reveal>
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#176f4e]"><span className="h-0.5 w-7 bg-[#f2cf45]"></span> Our initiatives</p>
            <h2 className="max-w-md text-2xl font-bold leading-tight tracking-tight sm:text-5xl">
              Driving change across <span className="sm:block">communities.</span>
            </h2>
            <p className="mt-2 text-sm text-[#596a60]">Skills, opportunity and local action for a more progressive society.</p>
          </div>
          <a className="inline-flex items-center gap-3 rounded-full border border-[#176f4e]/30 px-4 py-2 text-xs font-semibold text-[#176f4e] transition hover:border-[#176f4e] hover:bg-[#176f4e] hover:text-white" data-reveal href="#team">Meet our experts <span>↗</span></a>
        </div>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
          {initiatives.map(([image, title], index) => (
            <article className="w-[78vw] shrink-0 snap-start overflow-hidden rounded-2xl border border-[#e8eee9] bg-white shadow-sm md:w-auto md:shrink md:transition md:duration-300 md:hover:-translate-y-1 md:hover:shadow-lg" data-reveal key={image} style={{ transitionDelay: `${index * 100}ms` }}>
              <div className="overflow-hidden">
                <img className="h-40 w-full object-cover md:h-52 md:transition-transform md:duration-700 md:ease-out md:group-hover:scale-[1.05]" src={image} alt={title} />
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
