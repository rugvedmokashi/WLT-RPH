import { useState, useEffect } from "react";
import { SHOP_INFO } from "../data/rsdata";

export default function Contact({ onSubmitInquiry, prefilledSubject }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: prefilledSubject
      ? `Interested in pricing & availability for: ${prefilledSubject}`
      : "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        message: `Interested in pricing & availability for: ${prefilledSubject}`,
      }));
    }
  }, [prefilledSubject]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    onSubmitInquiry(form);
    setForm({ name: "", phone: "", email: "", message: "" });
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  };

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText(SHOP_INFO.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Smooth top progress bar based on filled fields
  const filledFields = [form.name, form.phone, form.email, form.message].filter(
    (v) => v.trim().length > 0
  ).length;
  const progressPercent = Math.max(18, (filledFields / 4) * 100);

  const timings = SHOP_INFO.timings || "Mon – Sun: 9:30 AM – 9:00 PM";
  const whatsappUrl = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(
    form.message ||
      `Hello ${SHOP_INFO.name}, I would like to enquire about your products.`
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Self-contained shimmer & micro-interaction keyframes */}
      <style>{`
        @keyframes btnShimmer {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(220%) skewX(-20deg); }
        }
        .animate-shimmer {
          animation: btnShimmer 3.2s ease-in-out infinite;
        }
      `}</style>

      <div className="grid gap-12 lg:grid-cols-5">
        {/* Left: Showroom Details */}
        <div className="lg:col-span-2">
          <div
            style={{ animationDelay: "40ms" }}
            className="animate-reveal inline-flex items-center gap-2 rounded-full border border-[#DCECE0] bg-white px-4 py-1.5 shadow-2xs"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
              Get In Touch
            </span>
          </div>

          <h1
            style={{ animationDelay: "110ms" }}
            className="animate-reveal mt-5 font-serif text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
          >
            <span className="text-[#1A4D2E]">Visit or </span>
            <span className="text-[#D4962A]">Enquire</span>
            <span className="text-[#1A4D2E]">.</span>
          </h1>

          <div className="animate-draw-line mt-4 h-1 w-36 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

          <p
            style={{ animationDelay: "180ms" }}
            className="animate-reveal mt-5 text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            Reach out for product rates, laminate catalogs, or bulk site orders.
            Every inquiry syncs directly to our showroom desk.
          </p>

          <div className="mt-8 space-y-4 text-sm">
            {/* Showroom Address Card (Click to Copy + Icon Flip) */}
            <div
              onClick={handleCopyAddress}
              title="Click to copy address"
              style={{ animationDelay: "240ms" }}
              className="animate-reveal group cursor-pointer rounded-3xl border border-[#DCECE0] bg-white/95 p-5 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E8F5EC] text-[#1A4D2E] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#1A4D2E] group-hover:text-white">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4962A]">
                      Showroom Address
                    </p>
                    <p className="mt-1 font-serif text-lg font-bold text-[#1A4D2E]">
                      {SHOP_INFO.name} ({SHOP_INFO.shortName})
                    </p>
                    <p className="mt-0.5 text-slate-600">{SHOP_INFO.address}</p>
                  </div>
                </div>

                <span
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold transition-all duration-300 ${
                    copied
                      ? "scale-105 bg-[#1A4D2E] text-white"
                      : "bg-[#F3FAF4] text-[#1A4D2E] opacity-75 group-hover:opacity-100"
                  }`}
                >
                  {copied ? "✓ Copied" : "Copy"}
                </span>
              </div>
            </div>

            {/* Store Timings Card */}
            <div
              style={{ animationDelay: "310ms" }}
              className="animate-reveal group rounded-3xl border border-[#DCECE0] bg-white/95 p-5 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-lg"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E8F5EC] text-[#1A4D2E] transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-[#1A4D2E] group-hover:text-white">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#D4962A]">
                      Store Timings
                    </p>
                    <p className="mt-1 font-bold text-[#1A4D2E]">{timings}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F5EC] px-3 py-1 text-[11px] font-bold text-[#1A4D2E]">
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#22C55E]" />
                  Open
                </span>
              </div>
            </div>

            {/* Shimmer WhatsApp Button */}
            <div
              style={{ animationDelay: "380ms" }}
              className="animate-reveal pt-1"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-[#22C55E] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-emerald-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-600/30"
              >
                <span
                  aria-hidden="true"
                  className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                />
                <svg
                  className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                <span>Quick Chat on WhatsApp</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Animated Inquiry Form */}
        <div
          style={{ animationDelay: "180ms" }}
          className="animate-reveal relative lg:col-span-3"
        >
          {/* Ambient Breathing Halo Behind Form Card */}
          <div
            aria-hidden="true"
            className="animate-ring-breathe pointer-events-none absolute -top-6 -right-6 -z-10 h-44 w-44 rounded-full bg-[#CBEAD6]/50 blur-2xl"
          />

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-7 shadow-2xs backdrop-blur-xs transition-shadow duration-500 hover:shadow-xl sm:p-10"
          >
            {/* Dynamic Top Completion Progress Bar */}
            <div className="absolute top-0 right-0 left-0 h-1 bg-[#EDF5EF]">
              <div
                style={{ width: `${progressPercent}%` }}
                className="h-full bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 ease-out"
              />
            </div>

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#D4962A]">
              Instant Quotation Desk
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
              Send an Inquiry
            </h2>
            <p className="mt-1.5 text-xs text-slate-500">
              Fill out the form below and our team will call you back with rates.
            </p>

            {submitted && (
              <div className="animate-reveal mt-5 flex items-center gap-2.5 rounded-2xl border border-[#CBE0D1] bg-[#E8F5EC] px-4 py-3.5 text-xs font-bold text-[#1A4D2E]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#1A4D2E] text-[11px] text-white">
                  ✓
                </span>
                <span>
                  Thank you! Your inquiry has been received. We will contact you
                  shortly.
                </span>
              </div>
            )}

            <div className="mt-6 space-y-4">
              <div
                style={{ animationDelay: "260ms" }}
                className="animate-reveal grid gap-4 sm:grid-cols-2"
              >
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A4D2E]">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-[#CBE0D1] bg-[#F8FBF9] px-4 py-3 text-sm text-slate-900 transition-all duration-300 focus:-translate-y-0.5 focus:border-[#1A4D2E] focus:bg-white focus:ring-4 focus:ring-[#1A4D2E]/10 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#1A4D2E]">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-xl border border-[#CBE0D1] bg-[#F8FBF9] px-4 py-3 text-sm text-slate-900 transition-all duration-300 focus:-translate-y-0.5 focus:border-[#1A4D2E] focus:bg-white focus:ring-4 focus:ring-[#1A4D2E]/10 focus:outline-none"
                  />
                </div>
              </div>

              <div
                style={{ animationDelay: "330ms" }}
                className="animate-reveal"
              >
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A4D2E]">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#CBE0D1] bg-[#F8FBF9] px-4 py-3 text-sm text-slate-900 transition-all duration-300 focus:-translate-y-0.5 focus:border-[#1A4D2E] focus:bg-white focus:ring-4 focus:ring-[#1A4D2E]/10 focus:outline-none"
                />
              </div>

              <div
                style={{ animationDelay: "400ms" }}
                className="animate-reveal"
              >
                <label className="block text-xs font-bold uppercase tracking-wider text-[#1A4D2E]">
                  Requirement Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Mention plywood, laminate brand, hardware items, or quantity..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#CBE0D1] bg-[#F8FBF9] px-4 py-3 text-sm text-slate-900 transition-all duration-300 focus:-translate-y-0.5 focus:border-[#1A4D2E] focus:bg-white focus:ring-4 focus:ring-[#1A4D2E]/10 focus:outline-none"
                />
              </div>

              <div
                style={{ animationDelay: "460ms" }}
                className="animate-reveal pt-1"
              >
                <button
                  type="submit"
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[#1A4D2E] py-4 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/15 transition-all duration-300 hover:-translate-y-1 hover:bg-[#D4962A] hover:shadow-lg"
                >
                  <span
                    aria-hidden="true"
                    className="animate-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  />
                  <span>Submit Inquiry</span>
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
