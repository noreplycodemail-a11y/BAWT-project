import { useState } from "react";
import { Mail, MapPin, Globe, Send, CheckCircle2 } from "lucide-react";
import PageHeader from "../components/PageHeader";
import headerContactImg from "../../assets/header-contact.jpg";
import { BTN_SHIMMER_CLASS, SECTION_SEAM_CLASS } from "../utils/motion";

const inquiryTypes = [
  "CSR Partnership",
  "Project Proposal",
  "Farmer & Rural Skilling",
  "Women & Youth Empowerment",
  "Community Volunteering",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    organisation: "",
    email: "",
    phone: "",
    topic: inquiryTypes[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[BAWT Inquiry] ${formData.topic} - ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nOrganisation: ${formData.organisation || "N/A"}\nEmail: ${formData.email}\nPhone: ${formData.phone || "N/A"}\nPartnership Area: ${formData.topic}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:trust.bawt@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Partner with us"
        title="Let’s Create Impact"
        highlight="Together"
        breadcrumb="Contact"
        bgImage={headerContactImg}
        description="Reach out for CSR collaborations, community training workshops, institutional partnerships, or volunteering opportunities."
      />

      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-24`}>
        <div className="mx-auto grid max-w-7xl gap-8 sm:gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
          {/* Contact Information (Second on mobile, Left on desktop) */}
          <div data-reveal="left" className="min-w-0 order-2 lg:order-1">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#475569] sm:mb-4 sm:px-3.5 sm:py-1.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8f7239]"></span>
              Get in touch
            </div>
            <h2 className="text-2xl font-bold leading-tight text-[#0f172a] sm:text-4xl">
              Connect with Brothers &amp; Associates Welfare Trust
            </h2>
            <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[#475569] sm:mt-4 sm:line-clamp-none sm:text-base">
              We collaborate with corporate CSR teams, academic specialists, and local community institutions to build scalable, locally owned welfare initiatives.
            </p>

            <div className="mt-5 space-y-3 sm:mt-8 sm:space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-3.5 shadow-2xs transition-colors hover:border-[#cbd5e1] sm:gap-4 sm:bg-white sm:p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#0f172a] text-[#d6be8a]">
                  <Mail size={18} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8f7239]">Email</p>
                  <a href="mailto:trust.bawt@gmail.com" className="mt-0.5 block text-sm font-semibold text-[#0f172a] hover:text-[#8f7239]">
                    trust.bawt@gmail.com
                  </a>
                  <a href="mailto:trust.bawt@outlook.com" className="mt-0.5 block text-sm font-semibold text-[#0f172a] hover:text-[#8f7239]">
                    trust.bawt@outlook.com
                  </a>
                </div>
              </div>

              <a
                href="https://www.brothersandassociates.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-md border border-[#e2e8f0] bg-white p-4 shadow-2xs transition-colors hover:border-[#94a3b8]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#0f172a] text-[#d6be8a]">
                  <Globe size={18} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8f7239]">Website</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#0f172a]">brothersandassociates.in</p>
                </div>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=26.931198076635923,80.93134457544005"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 rounded-md border border-[#e2e8f0] bg-white p-4 shadow-2xs transition-colors hover:border-[#94a3b8]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[#0f172a] text-[#d6be8a] transition-transform duration-300 group-hover:scale-105">
                  <MapPin size={18} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8f7239]">
                    Registered Office <span className="font-semibold text-[#64748b] group-hover:text-[#0f172a]">· Open Maps ↗</span>
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#334155] group-hover:text-[#0f172a]">
                    23 Mahfooz Nagar, Near SBI Bhitauli Sitapur Rd, Lucknow, Uttar Pradesh 226013
                  </p>
                </div>
              </a>
            </div>

            <div className="mt-6 rounded-md border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs text-[#0f172a]">
              <strong className="text-[#8f7239]">Credentials:</strong> Section 8 Non-Profit · CSR-1 Registered · Reg. No. 136/2023 · NGO Darpan ID: UP/2025/0623357
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[#e2e8f0] bg-[#fafaf9] p-2 shadow-xs sm:mt-6">
              <iframe
                title="Brothers & Associates Welfare Trust — Near SBI Bhitoli Khurd, Lucknow"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3557.126683168164!2d80.93134457544005!3d26.931198076635923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399956f84e41f635%3A0xe9658dcc88adcbd7!2sState%20Bank%20of%20India%2C%20Bhitoli%20Khurd!5e0!3m2!1sen!2sin!4v1797676125925!5m2!1sen!2sin"
                className="h-48 w-full rounded-lg border-0 sm:h-64"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Inquiry Form (First on mobile, Right on desktop) */}
          <div data-reveal="right" className="min-w-0 order-1 lg:order-2">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-md sm:p-8"
            >
              <h3 className="text-xl font-bold text-[#0f172a] sm:text-2xl">
                Send a partnership inquiry
              </h3>
              <p className="mt-1 text-xs text-[#475569] sm:text-sm">
                Fill in your details and your email client will open pre-addressed to our trust desk.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#0f172a]">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full rounded-md border border-[#e2e8f0] bg-[#fbfcfa] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#0f172a] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-org" className="mb-1.5 block text-xs font-semibold text-[#0f172a]">
                    Organisation / Institution
                  </label>
                  <input
                    id="contact-org"
                    name="organisation"
                    type="text"
                    value={formData.organisation}
                    onChange={handleChange}
                    placeholder="Company or NGO name"
                    className="w-full rounded-md border border-[#e2e8f0] bg-[#fbfcfa] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#0f172a] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#0f172a]">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-md border border-[#e2e8f0] bg-[#fbfcfa] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#0f172a] focus:bg-white"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-[#0f172a]">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 ..."
                    className="w-full rounded-md border border-[#e2e8f0] bg-[#fbfcfa] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#0f172a] focus:bg-white"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-semibold text-[#0f172a]">
                  Area of Interest
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  className="w-full rounded-md border border-[#e2e8f0] bg-[#fbfcfa] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#0f172a] focus:bg-white"
                >
                  {inquiryTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#0f172a]">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your CSR initiative, partnership idea, or community program..."
                  className="w-full rounded-md border border-[#e2e8f0] bg-[#fbfcfa] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-colors focus:border-[#0f172a] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className={`${BTN_SHIMMER_CLASS} mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors duration-300 hover:bg-[#1e293b]`}
              >
                <Send size={16} className="text-[#d6be8a]" />
                Send Message
              </button>

              {submitted && (
                <p className="mt-4 flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2.5 text-xs font-medium text-[#0f172a]">
                  <CheckCircle2 size={16} className="shrink-0" />
                  Email draft prepared for trust.bawt@gmail.com.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
