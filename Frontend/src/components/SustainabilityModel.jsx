import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import fieldSessionImg from "../../assets/image-4.jpeg";
import { BTN_SHIMMER_CLASS, OSCAR_BORDER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";

const journeySteps = [
  {
    number: "01",
    title: "Hands-on Field Training",
    subtitle: "Skills & Mentorship",
    description:
      "Practical workshops led by agri, education, and industry specialists.",
  },
  {
    number: "02",
    title: "Collectives & Digital Reach",
    subtitle: "FPOs, SHGs & Enterprises",
    description:
      "Digital marketing and market linkages for FPOs, SHGs, and rural enterprises.",
  },
  {
    number: "03",
    title: "Community-Led Growth",
    subtitle: "Self-Sustaining Impact",
    description:
      "Local leaders equipped to run and scale progress independently.",
  },
];

const ecosystemPartners = [
  "Corporates (CSR)",
  "Government Bodies",
  "Academic Institutions",
  "FPOs & SHGs",
  "Domain Experts",
];

export default function SustainabilityModel() {
  return (
    <section
      id="sustainability-model"
      className={`${SECTION_SEAM_CLASS} scroll-mt-20 overflow-hidden border-t-2 border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-16">
          {/* Left Column: Editorial Intro + Framed Field Visual + Direct Actions */}
          <div data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#ca8a04]">
              <span className="h-0.5 w-7 bg-[#ca8a04]" data-reveal="line"></span>
              Our Approach
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-[#0f172a] sm:text-5xl">
              From local skills to <span className="text-[#ca8a04]">lasting independence.</span>
            </h2>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#475569] sm:text-base">
              We partner with farmers, women’s groups, and youth until communities grow independently.
            </p>

            {/* Clean Framed Field Photo */}
            <div className="group relative mt-7 overflow-hidden rounded-md border border-[#e2e8f0] bg-white shadow-md">
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={fieldSessionImg}
                  alt="Farmers and community mentors interacting during a BAWT agricultural field session"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111c33]/80 via-[#111c33]/15 to-transparent" />
                <div className={OSCAR_BORDER_CLASS} />

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#f2cf45]">
                    Ground-Level Execution
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white sm:text-base">
                    Bridging institutional knowledge with rural communities
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/partner"
                className={`${BTN_SHIMMER_CLASS} group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#f2cf45] px-6 py-3 text-xs font-bold text-[#0b1324] shadow-[0_12px_28px_rgb(242,207,69,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fde047] hover:shadow-[0_16px_34px_rgb(242,207,69,0.34)] sm:text-sm`}
              >
                Collaborate With Us
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href="/BAWT-Company-Profile.pdf"
                download="BAWT-Company-Profile.pdf"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#0073e5]/30 bg-[#eef6fe] px-5 py-3 text-xs font-bold text-[#005bb8] transition-colors duration-300 hover:border-[#0073e5] hover:bg-[#dcecfc] sm:text-sm"
              >
                <Download size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                Trust Profile (PDF)
              </a>
            </div>
          </div>

          {/* Right Column: Clean Connected 3-Step Journey (No Boxy Cards) */}
          <div data-reveal="right" style={{ transitionDelay: "100ms" }}>
            <div className="relative pl-6 sm:pl-8 before:absolute before:left-[11px] before:top-3 before:bottom-3 before:w-px before:bg-[#cbd5e1] sm:before:left-[13px]">
              {journeySteps.map((step, index) => {
                const dotBorder = index === 1 ? "border-[#0073e5]" : "border-[#ca8a04]";
                const dotCore = index === 1 ? "bg-[#0073e5]" : "bg-[#ca8a04]";
                const numTint = index === 1 ? "text-[#0073e5]/25 group-hover:text-[#0073e5]/55" : index === 2 ? "text-[#ca8a04]/25 group-hover:text-[#ca8a04]/55" : "text-[#ca8a04]/25 group-hover:text-[#ca8a04]/55";

                return (
                  <div
                    key={step.number}
                    data-reveal
                    style={{ transitionDelay: `${index * 80}ms` }}
                    className={`group relative py-6 ${
                      index !== journeySteps.length - 1 ? "border-b border-[#e2e8f0]" : ""
                    }`}
                  >
                    {/* Timeline Node Dot */}
                    <span className={`absolute -left-[19px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 ${dotBorder} bg-[#f8fafc] transition-colors duration-300 sm:-left-[25px] sm:h-5 sm:w-5`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${dotCore}`} />
                    </span>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[.15em] text-[#0073e5]">
                        {step.subtitle}
                      </span>
                      <span className={`text-2xl font-black transition-colors duration-300 sm:text-3xl ${numTint}`}>
                        {step.number}
                      </span>
                    </div>

                    <h3 className="mt-1 text-xl font-bold text-[#0f172a] transition-colors duration-300 group-hover:text-[#ca8a04] sm:text-2xl">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Minimal Inline Collaborator Strip */}
            <div className="mt-6 border-t border-[#e2e8f0] pt-5">
              <p className="text-[11px] font-bold uppercase tracking-[.14em] text-[#0073e5]">
                Working Together With
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold text-[#334155] sm:text-sm">
                {ecosystemPartners.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    {idx > 0 && (
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${idx % 2 === 1 ? "bg-[#ca8a04]" : "bg-[#0073e5]"}`}
                        aria-hidden="true"
                      />
                    )}
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
