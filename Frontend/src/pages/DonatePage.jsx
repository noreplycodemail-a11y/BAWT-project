import { useState } from "react";
import {
  CheckCircle2,
  HeartHandshake,
  QrCode,
  ShieldCheck,
  Upload,
  X,
} from "lucide-react";
import PageHeader from "../components/PageHeader";
import headerPartnerImg from "../../assets/header-partner.jpg";
import {
  BTN_SHIMMER_CLASS,
  SECTION_SEAM_CLASS,
  SPOTLIGHT_CARD_CLASS,
  handleSpotlightMove,
} from "../utils/motion";

const quickAmounts = ["500", "1000", "2500", "5000"];

const inputClass =
  "w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-all duration-200 placeholder:text-[#94a3b8] focus:border-[#0f172a] focus:bg-white focus:ring-2 focus:ring-[#0f172a]/10";

export default function DonatePage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    amount: "",
    referenceNumber: "",
  });
  const [screenshot, setScreenshot] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setScreenshot(file);
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeader
        eyebrow="Support Grassroots Action"
        title="Contribute to"
        highlight="Lasting Change"
        breadcrumb="Donate"
        bgImage={headerPartnerImg}
        description="Your contribution directly strengthens farmer support, tree plantation, women empowerment, skill development, and community welfare."
      />

      <section className={`${SECTION_SEAM_CLASS} border-t border-[#e2e8f0] bg-[#fafaf9] px-4 py-8 sm:px-5 sm:py-16 md:py-20`}>
        <div className="mx-auto grid max-w-6xl gap-5 sm:gap-6 lg:grid-cols-[1.45fr_0.95fr] lg:items-start lg:gap-8">
          {/* Left Card: Donation Information Form */}
          <div
            data-reveal="left"
            className="min-w-0 order-2 rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-sm sm:p-8 lg:order-1"
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[#eef2f7] pb-4 sm:mb-6">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-[#0f172a] sm:text-2xl">
                  Donation Information
                </h2>
                <p className="mt-1 text-xs text-[#64748b] sm:text-sm">
                  Complete your UPI payment using the QR code and submit confirmation details below.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-[#fafaf9] px-3 py-1 text-[10px] font-semibold text-[#334155] sm:text-[11px]">
                <HeartHandshake size={14} className="text-[#8f7239]" /> Direct Trust Support
              </span>
            </div>

            {/* Quick Amount Selector */}
            <div className="mb-5">
              <span className="mb-2 block text-xs font-semibold text-[#334155]">
                Quick Select Amount (INR)
              </span>
              <div className="grid grid-cols-4 gap-2 sm:flex sm:flex-wrap">
                {quickAmounts.map((amt) => {
                  const active = formData.amount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, amount: amt }));
                        if (submitted) setSubmitted(false);
                      }}
                      className={`cursor-pointer rounded-lg border px-2 py-2 text-xs font-bold transition-all duration-200 sm:px-3.5 sm:py-1.5 ${
                        active
                          ? "border-[#0f172a] bg-[#0f172a] text-white shadow-xs"
                          : "border-[#cbd5e1] bg-[#fafaf9] text-[#334155] hover:border-[#0f172a] hover:text-[#0f172a]"
                      }`}
                    >
                      ₹{Number(amt).toLocaleString("en-IN")}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0f172a]" htmlFor="donate-fullName">
                    Full Name <span className="text-[#8f7239]">*</span>
                  </label>
                  <input
                    id="donate-fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0f172a]" htmlFor="donate-email">
                    Email Address <span className="text-[#8f7239]">*</span>
                  </label>
                  <input
                    id="donate-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@example.com"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0f172a]" htmlFor="donate-phone">
                    Phone Number <span className="text-[#8f7239]">*</span>
                  </label>
                  <input
                    id="donate-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0f172a]" htmlFor="donate-amount">
                    Donation Amount (INR) <span className="text-[#8f7239]">*</span>
                  </label>
                  <input
                    id="donate-amount"
                    name="amount"
                    type="number"
                    min="1"
                    required
                    value={formData.amount}
                    onChange={handleChange}
                    placeholder="e.g. 1000"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0f172a]" htmlFor="donate-reference">
                    Reference Number <span className="text-[#8f7239]">*</span>
                  </label>
                  <input
                    id="donate-reference"
                    name="referenceNumber"
                    type="text"
                    required
                    value={formData.referenceNumber}
                    onChange={handleChange}
                    placeholder="UPI Ref / UTR Number"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-[#0f172a]" htmlFor="donate-screenshot">
                    Upload Payment Screenshot <span className="text-[#8f7239]">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 transition-colors focus-within:border-[#0f172a] focus-within:bg-white">
                    <label
                      htmlFor="donate-screenshot"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded bg-white px-2.5 py-1 text-xs font-semibold text-[#0f172a] shadow-xs ring-1 ring-[#cbd5e1] transition-colors hover:border-[#0f172a]"
                    >
                      <Upload size={13} />
                      Choose File
                    </label>
                    <input
                      id="donate-screenshot"
                      type="file"
                      required
                      accept="image/*,.pdf"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    <span className="min-w-0 flex-1 truncate text-xs text-[#64748b]">
                      {screenshot ? screenshot.name : "No file chosen"}
                    </span>
                    {screenshot && (
                      <button
                        type="button"
                        aria-label="Remove selected screenshot"
                        onClick={() => setScreenshot(null)}
                        className="cursor-pointer rounded p-0.5 text-[#64748b] hover:bg-[#e2e8f0] hover:text-[#0f172a]"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className={`${BTN_SHIMMER_CLASS} mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0f172a] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1e293b]`}
              >
                Submit Donation
              </button>

              {submitted && (
                <div className="flex items-start gap-3 rounded-md border border-[#cbd5e1] bg-[#f8fafc] p-4 text-xs leading-relaxed text-[#0f172a] sm:text-sm">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#8f7239]" />
                  <div>
                    <p className="font-bold text-[#0f172a]">
                      Thank you, {formData.fullName}! Your donation details have been recorded.
                    </p>
                    <p className="mt-1 text-[#475569]">
                      Amount: <strong>₹{formData.amount}</strong> · Ref:{" "}
                      <strong>{formData.referenceNumber}</strong>
                      {screenshot ? ` · Proof: ${screenshot.name}` : ""}. For official receipt inquiries, email{" "}
                      <a href="mailto:trust.bawt@gmail.com" className="font-semibold text-[#0f172a] underline">
                        trust.bawt@gmail.com
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right Card: Scan to Donate QR Code Slot */}
          <div
            data-reveal="right"
            className={`${SPOTLIGHT_CARD_CLASS} min-w-0 order-1 flex flex-col items-center rounded-xl border border-[#e2e8f0] bg-white p-4 text-center shadow-sm sm:p-8 lg:sticky lg:top-28 lg:order-2`}
            style={{ "--spotlight-color": "rgb(143 114 57 / 8%)" }}
            onPointerMove={(e) => handleSpotlightMove(e)}
          >
            <h3 className="text-base font-extrabold text-[#0f172a] sm:text-xl">
              Scan to Donate
            </h3>

            {/* QR Frame — Swap inner placeholder with your Trust QR image when ready */}
            <div className="mt-3 flex w-full max-w-[205px] flex-col items-center justify-center rounded-xl border-2 border-[#cbd5e1] bg-gradient-to-b from-[#fafaf9] to-white p-3.5 shadow-inner sm:mt-4 sm:max-w-[260px] sm:p-5">
              {/* TODO: Replace placeholder div below with:
                  <img src={qrCodeImg} alt="BAWT UPI QR Code" className="h-52 w-52 rounded object-contain" /> */}
              <div className="flex aspect-square w-full max-w-[168px] flex-col items-center justify-center rounded-lg border-2 border-dashed border-[#cbd5e1] bg-white p-3 text-center sm:max-w-[196px] sm:p-4">
                <QrCode size={68} strokeWidth={1.5} className="text-[#0f172a] sm:h-[84px] sm:w-[84px]" />
                <span className="mt-2.5 rounded-full border border-[#e2e8f0] bg-[#fafaf9] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#8f7239] sm:mt-3 sm:px-3 sm:py-1 sm:text-[10px]">
                  QR Photo Coming Soon
                </span>
                <span className="mt-1 text-[10px] leading-snug text-[#64748b] sm:mt-1.5 sm:text-[11px]">
                  Trust UPI / Bank QR space
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs font-medium text-[#475569] sm:text-sm">
              Scan this QR code to make a direct payment
            </p>

            {/* Trust Verification Strip */}
            <div className="mt-5 w-full rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-left">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0f172a]">
                <ShieldCheck size={15} className="shrink-0 text-[#8f7239]" />
                Brothers &amp; Associates Welfare Trust
              </div>
              <p className="mt-1 text-[11px] text-[#64748b]">
                Reg. No. 136/2023 · NGO Darpan: UP/2025/0623357
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
