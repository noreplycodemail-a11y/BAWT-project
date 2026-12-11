import communityImage from "../../assets/image-3.jpeg";

export default function About() {
  return (
    <section className="border-y border-[#dfe9e1] bg-[#f4f8f5] px-5 py-16 md:py-24" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <div data-reveal>
          <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#8b6a2c]">
            <span className="h-0.5 w-7 bg-[#e6bd4b]"></span>
            About our trust
          </p>
          <h2 className="text-4xl font-bold leading-tight tracking-tight text-[#263b32] sm:text-5xl lg:text-6xl">
            A better future,<br />built together.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5d6259] sm:text-lg">
            At Brothers & Associates, we bring resources, compassion and expertise together to create lasting social impact. Our work is grounded in empathy, integrity and collaboration—and shaped by the communities we serve.
          </p>
          <div className="mt-7 flex flex-wrap gap-2 text-sm font-semibold text-[#46584b]">
            <span className="rounded-full border border-[#d9cdb6] bg-[#fffaf1] px-4 py-2">Empathy</span>
            <span className="rounded-full border border-[#d9cdb6] bg-[#fffaf1] px-4 py-2">Integrity</span>
            <span className="rounded-full border border-[#d9cdb6] bg-[#fffaf1] px-4 py-2">Collaboration</span>
          </div>
          <div className="mt-8 border-t border-[#e3e9e4] pt-5">
            <p className="text-[11px] font-bold uppercase tracking-[.13em] text-[#8b6a2c]">Registered trust · 2023</p>
            <p className="mt-1 text-xs text-[#73766d]">Reg. No. 136/2023 · NGO Darpan ID: UP/2025/0623357</p>
          </div>
        </div>
        <div className="group relative" data-reveal>
          <div className="overflow-hidden rounded-[2rem] shadow-xl">
            <img className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" src={communityImage} alt="Community participants and trainers at a trust event" />
          </div>
          <div className="absolute -bottom-5 left-4 max-w-[260px] rounded-2xl bg-[#e6bd4b] px-5 py-4 text-[#263b32] shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:shadow-xl sm:left-8">
            <p className="text-sm font-bold">Community at the centre</p>
            <p className="mt-1 text-xs leading-relaxed">Lasting progress, shaped and owned locally.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
