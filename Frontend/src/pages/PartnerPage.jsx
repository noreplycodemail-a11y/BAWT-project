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
      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div data-reveal="left">
              <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#ca8a04]">
                <span className="h-0.5 w-7 bg-[#ca8a04]" data-reveal="line"></span>
                Collaboration ecosystem
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl lg:text-5xl">
                Who we <span className="text-[#ca8a04]">partner with</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#475569] md:text-base" data-reveal="right">
              Synergistic inter-organizational partnerships that scale community impact across people, planet, and opportunity.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnerGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.title}
                  data-reveal="scale"
                  style={{ transitionDelay: `${index * 65}ms` }}
                >
                  <article
                    className={`${SPOTLIGHT_CARD_CLASS} group flex h-full flex-col justify-between rounded-md border border-[#e2e8f0] bg-[#f8fafc] p-6 shadow-xs transition-colors duration-300 hover:border-[#ca8a04]/45 hover:bg-white hover:shadow-md`}
                    style={{ "--spotlight-color": "rgb(242 207 69 / 10%)" }}
                    onPointerMove={(e) => handleSpotlightMove(e)}
                  >
                    <div className="relative z-10">
                      <span className="inline-grid h-11 w-11 place-items-center rounded-md bg-[#111c33] text-[#f2cf45] transition-transform duration-300 group-hover:scale-105">
                        <Icon size={20} />
                      </span>
                      <h3 className="mt-5 text-lg font-bold text-[#0f172a] transition-colors group-hover:text-[#ca8a04]">
                        {group.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {group.description}
                      </p>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partnership Model (From Expertise to Action) */}
      <section className={`${SECTION_SEAM_CLASS} border-t-2 border-[#e2e8f0] bg-white px-5 py-16 md:py-24`}>
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 max-w-2xl" data-reveal="left">
            <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[.15em] text-[#ca8a04]">
              <span className="h-0.5 w-7 bg-[#ca8a04]" data-reveal="line"></span>
              From expertise to action
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              How our partnerships work
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {collaborationSteps.map((item, index) => (
              <div
                key={item.step}
                data-reveal
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="h-full rounded-md border border-[#e2e8f0] bg-white p-6 shadow-xs">
                  <span
                    className={`inline-block rounded px-2.5 py-1 text-xs font-extrabold tracking-wider ${
                      index === 1
                        ? "bg-[#e8f3fe] text-[#0073e5]"
                        : index === 2
                          ? "bg-[#e8f3fe] text-[#0073e5]"
                          : "bg-[#eef2f7] text-[#ca8a04]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#0f172a]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Credentials Strip */}
          <div className="mt-10 grid gap-4 rounded-lg bg-[#111c33] p-6 text-white shadow-xl sm:grid-cols-2 lg:grid-cols-4 lg:p-8" data-reveal="scale">
            {credentials.map((item, idx) => (
              <div key={item.label} className={`border-l-2 pl-4 ${idx % 2 === 1 ? "border-[#0073e5]/70" : "border-[#f2cf45]/70"}`}>
                <p className={`text-[11px] font-bold uppercase tracking-[.14em] ${idx % 2 === 1 ? "text-[#66b2ff]" : "text-[#f2cf45]"}`}>
                  {item.label}
                </p>
                <p className="mt-1 text-base font-bold text-white">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


    </>
  );
}
