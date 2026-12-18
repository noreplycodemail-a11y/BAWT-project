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
  "w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3.5 py-2.5 text-sm text-[#0f172a] outline-none transition-all duration-200 placeholder:text-[#94a3b8] focus:border-[#ca8a04] focus:bg-white focus:ring-2 focus:ring-[#f2cf45]/25";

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

      <section className={`${SECTION_SEAM_CLASS} border-t-2 border-[#e2e8f0] bg-white px-4 py-10 sm:px-5 sm:py-16 md:py-20`}>
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.45fr_0.95fr] lg:items-start lg:gap-8">
          {/* Left Card: Donation Information Form */}
          <div
            data-reveal="left"
            className="order-2 rounded-lg border border-[#e2e8f0] bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.06)] sm:p-8 lg:order-1"
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#eef2f7] pb-4">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#ca8a04] sm:text-2xl">
                  Donation Information
                </h2>
                <p className="mt-1 text-xs text-[#64748b] sm:text-sm">
                  Complete your UPI payment using the QR code and submit confirmation details below.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fefce8] px-3 py-1 text-[11px] font-bold text-[#ca8a04] ring-1 ring-[#ca8a04]/25">
                <HeartHandshake size={14} /> Direct Trust Support
              </span>
            </div>

            {/* Quick Amount Selector */}
            <div className="mb-5">
              <span className="mb-2 block text-xs font-semibold text-[#334155]">
                Quick Select Amount (INR)
              </span>
              <div className="flex flex-wrap gap-2">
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
                      className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                        active
                          ? "border-[#f2cf45] bg-[#f2cf45] text-[#0b1324] shadow-sm"
                          : "border-[#cbd5e1] bg-[#f8fafc] text-[#334155] hover:border-[#ca8a04] hover:text-[#ca8a04]"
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
                    Full Name <span className="text-[#ca8a04]">*</span>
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
                    Email Address <span className="text-[#ca8a04]">*</span>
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
                    Phone Number <span className="text-[#ca8a04]">*</span>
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
                    Donation Amount (INR) <span className="text-[#ca8a04]">*</span>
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
                    Reference Number <span className="text-[#ca8a04]">*</span>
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
                    Upload Payment Screenshot <span className="text-[#ca8a04]">*</span>
                  </label>
                  <div className="flex items-center gap-2 rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-2 transition-colors focus-within:border-[#ca8a04] focus-within:bg-white">
                    <label
                      htmlFor="donate-screenshot"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded bg-white px-2.5 py-1 text-xs font-semibold text-[#0f172a] shadow-xs ring-1 ring-[#cbd5e1] transition-colors hover:border-[#ca8a04] hover:text-[#ca8a04]"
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
                className={`${BTN_SHIMMER_CLASS} mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#f2cf45] px-6 py-3.5 text-sm font-bold text-[#0b1324] shadow-[0_10px_24px_rgba(242,207,69,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fde047]`}
              >
                Submit Donation
              </button>

              {submitted && (
                <div className="flex items-start gap-3 rounded-md border border-[#ca8a04]/30 bg-[#fefce8] p-4 text-xs leading-relaxed text-[#0f172a] sm:text-sm">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#ca8a04]" />
                  <div>
                    <p className="font-bold text-[#ca8a04]">
                      Thank you, {formData.fullName}! Your donation details have been recorded.
                    </p>
                    <p className="mt-1 text-[#475569]">
                      Amount: <strong>₹{formData.amount}</strong> · Ref:{" "}
                      <strong>{formData.referenceNumber}</strong>
                      {screenshot ? ` · Proof: ${screenshot.name}` : ""}. For official receipt inquiries, email{" "}
                      <a href="mailto:trust.bawt@gmail.com" className="font-semibold text-[#0073e5] underline">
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
            className={`${SPOTLIGHT_CARD_CLASS} order-1 flex flex-col items-center rounded-lg border border-[#e2e8f0] bg-white p-5 text-center shadow-[0_14px_40px_rgba(15,23,42,0.06)] sm:p-8 lg:sticky lg:top-28 lg:order-2`}
            style={{ "--spotlight-color": "rgb(242 207 69 / 12%)" }}
            onPointerMove={(e) => handleSpotlightMove(e)}
          >
            <h3 className="text-lg font-extrabold text-[#ca8a04] sm:text-xl">
              Scan to Donate
            </h3>

            {/* QR Frame — Swap inner placeholder with your Trust QR image when ready */}
            <div className="mt-4 flex w-full max-w-[260px] flex-col items-center justify-center rounded-lg border-[3px] border-[#f2cf45] bg-gradient-to-b from-[#f8fafc] to-white p-5 shadow-inner">
              {/* TODO: Replace placeholder div below with:
                  <img src={qrCodeImg} alt="BAWT UPI QR Code" className="h-52 w-52 rounded object-contain" /> */}
              <div className="flex aspect-square w-full max-w-[196px] flex-col items-center justify-center rounded-md border-2 border-dashed border-[#cbd5e1] bg-white p-4 text-center">
                <QrCode size={84} strokeWidth={1.5} className="text-[#111c33]" />
                <span className="mt-3 rounded-full bg-[#fef9c3] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#854d0e]">
                  QR Photo Coming Soon
                </span>
                <span className="mt-1.5 text-[11px] leading-snug text-[#64748b]">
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
                <ShieldCheck size={15} className="shrink-0 text-[#ca8a04]" />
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
