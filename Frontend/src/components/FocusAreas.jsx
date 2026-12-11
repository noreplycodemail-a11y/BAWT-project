const focusAreas = [
  ["♧", "Agriculture &", "Farmer support", "bg-[#fff1d2]", "bg-[#f6dfa2]", "text-[#8c6610]"],
  ["◎", "Environment &", "Sustainability", "bg-[#e7f1f3]", "bg-[#c9e2e8]", "text-[#276673]"],
  ["♡", "Women & youth", "Empowerment", "bg-[#fae8e4]", "bg-[#f5cbc1]", "text-[#9c4d45]"],
  ["▤", "Education &", "Skill development", "bg-[#eceafb]", "bg-[#d8d5f3]", "text-[#5551a5]"],
  ["+", "Healthcare &", "Social welfare", "bg-[#ffead9]", "bg-[#f8d0ae]", "text-[#9b592d]"],
];

export default function FocusAreas() {
  return (
    <section className="border-b border-[#e8eee9] bg-white px-5 py-16 md:py-24" aria-labelledby="focus-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:mb-10">
          <div data-reveal>
            <p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-[#8b6a2c]">Our focus areas</p>
            <h2 className="text-3xl font-bold tracking-tight text-[#263b32] sm:text-4xl" id="focus-title">Where we create impact</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#686b63]" data-reveal>Five connected priorities, shaped around community needs.</p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
          {focusAreas.map(([icon, firstLine, secondLine, cardColor, iconColor, textColor], index) => (
            <article className={`group flex min-h-[190px] flex-col items-start justify-between rounded-2xl p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[210px] sm:p-6 ${cardColor}`} data-reveal key={firstLine} style={{ transitionDelay: `${index * 90}ms` }}>
              <span className={`grid h-14 w-14 place-items-center rounded-full text-3xl font-bold transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110 ${iconColor} ${textColor}`} aria-hidden="true">{icon}</span>
              <h3 className="mt-6 text-base font-bold leading-snug text-[#263b32] sm:text-lg">{firstLine}<br />{secondLine}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
