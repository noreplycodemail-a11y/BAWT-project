import { useState } from "react";
import {
  Building2,
  Landmark,
  GraduationCap,
  Users,
  Handshake,
  CheckCircle2,
  Send,
  ShieldCheck,
  Mail,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import headerPartnerImg from "../../assets/header-partner.jpg";
import {
  BTN_SHIMMER_CLASS,
  SECTION_SEAM_CLASS,
  SPOTLIGHT_CARD_CLASS,
  handleSpotlightMove,
} from "../utils/motion";

const partnerGroups = [
  {
    icon: Building2,
    title: "Corporates & CSR Teams",
    description:
      "Design and implement accountable CSR initiatives in environment, rural skilling, women empowerment, and community health.",
  },
  {
    icon: GraduationCap,
    title: "Academic & Research Institutions",
    description:
      "Translate agricultural, nutritional, and technical research into practical field workshops and farmer capacity-building.",
  },
  {
    icon: Landmark,
    title: "Government Bodies",
    description:
      "Collaborate on grassroots mobilisation, rural youth skill training, and public welfare awareness across communities.",
  },
  {
    icon: Users,
    title: "Domain Experts & Mentors",
    description:
      "Join our consortium of specialists, retired industry veterans, and scholars delivering structured mentorship and advisory.",
  },
  {
    icon: Handshake,
    title: "Grassroots FPOs, SHGs & NGOs",
    description:
      "Scale reach through inter-organizational partnerships, digital marketing enablement, and locally owned livelihood models.",
  },
];

const collaborationSteps = [
  {
    step: "01",
    title: "Institutional Alignment",
    description:
      "We bridge the gap between institutional expertise and grassroots execution, aligning shared social and environmental goals.",
  },
  {
    step: "02",
    title: "Training & Digital Enablement",
    description:
      "Our specialists deliver tailored workshops, FPO/SHG capacity building, and practical digital solutions for livelihood growth.",
  },
  {
    step: "03",
    title: "Local Ownership & Sustainability",
    description:
      "We design every program with a clear path to community ownership so initiatives evolve into self-managed local assets.",
  },
];

const credentials = [
  { label: "Trust Registration", value: "Regd No. 136 / 2023" },
  { label: "Governing Act", value: "Indian Trusts Act, 1882" },
  { label: "NGO Darpan ID", value: "UP/2025/0623357" },
  { label: "Registered Office", value: "Lucknow, Uttar Pradesh" },
];

const orgTypes = [
  "Corporate / CSR Team",
  "Academic / Research Institution",
  "Government Body",
  "NGO / FPO / SHG",
  "Domain Expert / Individual Volunteer",
];

export default function PartnerPage() {
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    orgType: orgTypes[0],
    email: "",
    phone: "",
    proposal: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      `[BAWT Partnership] ${formData.orgType} - ${formData.organisation || formData.name}`,
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nOrganisation: ${formData.organisation || "N/A"}\nOrganisation Type: ${formData.orgType}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\n\nCollaboration Proposal:\n${formData.proposal}`,
    );
    window.location.href = `mailto:trust.bawt@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Partner with us"
        title="Let’s create change that"
        highlight="communities can own."
        breadcrumb="Partner with us"
        bgImage={headerPartnerImg}
        description="We welcome collaborations with institutions, corporates, government bodies, experts and grassroots organizations committed to sustainable, inclusive development."
      />

      {/* Who Can Partner */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 flex flex-col gap-3 sm:mb-10 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-4">
            <div data-reveal="left">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
                Collaboration ecosystem
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
                Who we <span className="text-[#8f7239]">partner with</span>
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#475569] sm:text-sm md:text-base" data-reveal="right">
              Synergistic inter-organizational partnerships that scale community impact across people, planet, and opportunity.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {partnerGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  data-reveal="scale"
                  style={{ transitionDelay: `${index * 65}ms` }}
                  className="min-w-0"
                >
                  <article
                    className={`${SPOTLIGHT_CARD_CLASS} group flex h-full flex-col justify-between rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-4 shadow-2xs transition-colors duration-300 hover:border-[#cbd5e1] hover:bg-white hover:shadow-md sm:p-6`}
                    style={{ "--spotlight-color": "rgb(143 114 57 / 8%)" }}
                    onPointerMove={(e) => handleSpotlightMove(e)}
                  >
                    <div className="relative z-10 flex items-start gap-3.5 sm:block">
                      <span className="inline-grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#0f172a] text-[#d6be8a] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                        <Icon size={17} className="sm:h-5 sm:w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[#0f172a] transition-colors group-hover:text-[#8f7239] sm:mt-5 sm:text-lg">
                          {group.title}
                        </h3>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:mt-2 sm:line-clamp-none sm:text-sm">
                          {group.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Model (From Expertise to Action) */}
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#f3f2ee] px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-7 max-w-2xl sm:mb-10" data-reveal="left">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] shadow-sm sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
              From expertise to action
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              How our partnerships work
            </h2>
          </div>

          <div className="grid gap-3 sm:gap-5 md:grid-cols-3">
            {collaborationSteps.map((item, index) => (
              <div
                key={item.step}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
                className="min-w-0"
              >
                <div className="h-full rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs sm:p-6">
                  <span className="inline-block rounded-md bg-[#fafaf9] px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-[#8f7239] ring-1 ring-[#e2e8f0] sm:py-1 sm:text-xs">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#0f172a] sm:mt-4 sm:text-xl">{item.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Credentials Strip (Clean Light Corporate Strip) */}
          <div className="mt-7 grid grid-cols-2 gap-4 rounded-xl border border-[#e2e8f0] bg-white p-5 text-[#0f172a] shadow-sm sm:mt-10 sm:p-7 lg:grid-cols-4 lg:p-8" data-reveal="scale">
            {credentials.map((item) => (
              <div key={item.label} className="min-w-0 border-l-2 border-[#c8ad72]/70 pl-3 sm:pl-4">
                <p className="text-[10px] font-bold uppercase tracking-[.14em] text-[#8f7239] sm:text-[11px]">
                  {item.label}
                </p>
                <p className="mt-1 text-xs font-bold text-[#0f172a] sm:text-base">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
