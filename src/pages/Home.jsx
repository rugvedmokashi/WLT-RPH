import { useState } from "react";
import { SHOP_INFO, AUTHORIZED_BRANDS, PRODUCTS } from "../data/rsdata";

export default function Home({ onNavigate, products = PRODUCTS }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 16,
      rotateY: x * 16,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const trustHighlights = [
    {
      value: `${AUTHORIZED_BRANDS.length}+`,
      label: "Authorized Brand Partners",
      sub: "Direct factory sourcing",
    },
    {
      value: "IS:710",
      label: "Marine Grade Certified",
      sub: "100% Borer & termite proof",
    },
    {
      value: `${products.length}+`,
      label: "Hardware & Fitting Lines",
      sub: "Architectural & furniture stock",
    },
    {
      value: "Same-Day",
      label: "Site Dispatch Ready",
      sub: "Bulk & retail orders",
    },
  ];

  const featuredCategories = [
    {
      num: "01",
      title: "Architectural & Bath Hardware",
      desc: "Telescopic channels, hydraulic bed lifts, mortise locks, brass door kits, and SS bath fittings.",
      badge: "Maskot Silver • Onyx • Hettich • Godrej",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <polyline points="9 12 11 14 15 10" />
        </svg>
      ),
    },
    {
      num: "02",
      title: "Plywood & Blockboards",
      desc: "BWP Marine IS:710, MR Commercial IS:303, and calibrated hardwood boards built for zero-warp strength.",
      badge: "CenturyPly & More",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "Decorative Laminates",
      desc: "High-gloss, matte, suede, and anti-fingerprint 1mm & 1.25mm sheets in 400+ modern textures.",
      badge: "Merino • Royale Touche • Virgo",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      ),
    },
    {
      num: "04",
      title: "Flush Doors & MDF",
      desc: "Heavy-duty pine core flush doors and smooth CNC-grade plain & pre-laminated MDF boards.",
      badge: "30mm / 35mm Ready Stock",
      icon: (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
        >
          <path d="M5 3h14a1 1 0 0 1 1 1v17H4V4a1 1 0 0 1 1-1z" />
          <circle cx="16" cy="12" r="1" fill="currentColor" />
        </svg>
      ),
    },
  ];

  return (
    <div className="space-y-20 pb-24">
      <style>{`
        @keyframes heroShimmer {
          0% { transform: translateX(-130%) skewX(-20deg); }
          60%, 100% { transform: translateX(250%) skewX(-20deg); }
        }
        @keyframes orbitSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .btn-shimmer {
          animation: heroShimmer 3.4s ease-in-out infinite;
        }
        .animate-orbit-slow {
          animation: orbitSlow 28s linear infinite;
        }
      `}</style>

      {/* =========================================================
          HERO SECTION (Choreographed Entrance + 3D Halo Showcase)
          ========================================================= */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* LEFT COLUMN: Staggered Editorial Typography & Luxury Buttons */}
          <div className="lg:col-span-6">
            {/* Top Status Pill */}
            <div
              style={{ animationDelay: "40ms" }}
              className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-[#DCECE0] bg-white/95 px-4 py-1.5 shadow-2xs backdrop-blur-xs"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2E7D32]" />
              </span>
              <span className="text-xs font-semibold text-slate-700">
                {SHOP_INFO.address}
              </span>
            </div>

            {/* 3-Line Two-Tone Editorial Serif Headline */}
            <h1
              style={{ animationDelay: "120ms" }}
              className="animate-reveal mt-7 font-serif text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[64px]"
            >
              <span className="block text-[#1A4D2E]">Trusted Plywood</span>
              <span className="block text-[#D4962A]">Laminates &</span>
              <span className="inline-block text-[#1A4D2E]">
                Hardware<span className="text-[#D4962A]">.</span>
              </span>
            </h1>

            {/* Signature Dual-Tone Drawing Underline */}
            <div className="animate-draw-line mt-4 h-1 w-48 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

            {/* Subcopy */}
            <p
              style={{ animationDelay: "200ms" }}
              className="animate-reveal mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-[17px]"
            >
              Discover architectural-grade plywood, laminates & fittings.{" "}
              <strong className="font-bold text-[#1A4D2E]">
                ISI-certified & termite-proof.
              </strong>{" "}
              Curated from leading brands and ready for fast site delivery.
            </p>

            {/* Upgraded Luxury CTA Buttons */}
            <div
              style={{ animationDelay: "280ms" }}
              className="animate-reveal mt-9 flex flex-wrap items-center gap-4"
            >
              {/* Primary Liquid-Sweep + Shimmer Button */}
              <button
                type="button"
                onClick={() => onNavigate("Products")}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#1A4D2E] py-3.5 pr-4 pl-7 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(26,77,46,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-8px_rgba(212,150,42,0.45)] active:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="btn-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#D4962A] to-[#C4861E] transition-transform duration-300 ease-out group-hover:translate-x-0"
                />
                <span className="relative z-10">Explore Catalog</span>
                <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#1A4D2E]">
                  →
                </span>
              </button>

              {/* Secondary Architectural Fill-Sweep Button */}
              <button
                type="button"
                onClick={() => onNavigate("Contact")}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border-2 border-[#1A4D2E]/25 bg-white/90 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A4D2E] shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1A4D2E] hover:text-white hover:shadow-lg active:scale-95"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 translate-y-full bg-[#1A4D2E] transition-transform duration-300 ease-out group-hover:translate-y-0"
                />
                <span className="relative z-10">Get Free Estimate</span>
                <span className="relative z-10 text-sm text-[#D4962A] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                  ↗
                </span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Interactive Circular Showcase + Orbiting Ring + Dual Floating Cards */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ animationDelay: "160ms" }}
            className="animate-reveal relative flex items-center justify-center py-8 lg:col-span-6"
          >
            {/* Outer Dashed Architectural Orbit Ring */}
            <div
              aria-hidden="true"
              className="animate-orbit-slow pointer-events-none absolute h-[360px] w-[360px] rounded-full border border-dashed border-[#D4962A]/35 sm:h-[475px] sm:w-[475px]"
            />

            {/* Concentric Breathing Halo Rings */}
            <div
              aria-hidden="true"
              className="animate-ring-breathe-delayed absolute h-[335px] w-[335px] rounded-full border border-white/80 bg-white/30 sm:h-[440px] sm:w-[440px]"
            />
            <div
              aria-hidden="true"
              className="animate-ring-breathe absolute h-[295px] w-[295px] rounded-full border border-[#DCECE0] bg-[#E3F2E7]/65 sm:h-[390px] sm:w-[390px]"
            />

            {/* 3D Tilting Main Circular Photo Frame */}
            <div
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
              className="group relative z-10 h-[265px] w-[265px] overflow-hidden rounded-full border-[10px] border-white bg-[#D7E8DC] shadow-[0_28px_65px_-15px_rgba(26,77,46,0.28)] transition-transform duration-200 ease-out sm:h-[345px] sm:w-[345px]"
            >
              <img
                src="products/home.png"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/products/brass-door-kit.png";
                }}
                alt="Luxury Wood & Laminate Interior"
                className="h-full w-full rounded-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-[#1A4D2E]/25 via-transparent to-white/25" />
            </div>

            {/* Top-Left Floating Quality Pill */}
            <div className="animate-float-reverse absolute top-6 left-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-[#DCECE0] bg-white/95 px-4 py-3 shadow-[0_14px_34px_-10px_rgba(26,77,46,0.16)] backdrop-blur-xs sm:flex">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E8F5EC] text-[#1A4D2E]">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </span>
              <div>
                <p className="text-[11px] font-extrabold text-[#1A4D2E]">
                  Termite & Borer Proof
                </p>
                <p className="text-[10px] font-medium text-slate-500">
                  100% Genuine Brand Stock
                </p>
              </div>
            </div>

            {/* Right Floating Authorized Stock Spec Card */}
            <div className="animate-float-slow absolute right-1 bottom-8 z-20 rounded-2xl border border-[#E3EFE6] bg-white/95 px-5 py-4 shadow-[0_18px_40px_-10px_rgba(26,77,46,0.18)] backdrop-blur-xs transition-transform duration-300 hover:scale-105 sm:right-2 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                AUTHORIZED STOCK
              </p>
              <p className="mt-1 font-serif text-2xl font-extrabold text-[#1A4D2E] sm:text-3xl">
                {AUTHORIZED_BRANDS.length}+ Brands
              </p>
              <p className="text-xs font-medium text-slate-500">
                {products.length} Core Categories
              </p>
              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E3F4E8] px-3 py-0.5 text-[11px] font-bold text-[#1A4D2E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                IS:710 Certified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SHOWROOM TRUST METRICS BAR
          ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {trustHighlights.map((stat, idx) => (
            <div
              key={stat.label}
              style={{ animationDelay: `${idx * 80}ms` }}
              className="animate-reveal group relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-6 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-lg"
            >
              <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 group-hover:w-full" />
              <p className="font-serif text-2xl font-extrabold text-[#1A4D2E] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#D4962A]">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.sub}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          INFINITE AUTHORIZED BRANDS MARQUEE
          ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 py-6 shadow-2xs backdrop-blur-xs">
          <p className="mb-3.5 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4962A]">
            Authorized Brand Partners
          </p>
          <div className="relative flex overflow-hidden">
            <div className="animate-marquee gap-4">
              {[...AUTHORIZED_BRANDS, ...AUTHORIZED_BRANDS].map((brand, idx) => (
                <button
                  key={`${brand}-${idx}`}
                  type="button"
                  onClick={() => onNavigate("Products")}
                  className="mx-2 inline-flex items-center gap-2 rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-5 py-2 text-xs font-bold text-[#1A4D2E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:bg-[#1A4D2E] hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4962A]" />
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED PRODUCT CATEGORIES (Interactive Architectural Cards)
          ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Our Collection
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#1A4D2E] sm:text-4xl">
              Everything Under One Roof
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate("Products")}
            className="group inline-flex items-center gap-2.5 self-start rounded-full border border-[#CBE0D1] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A4D2E] shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:bg-[#1A4D2E] hover:text-white sm:self-auto"
          >
            <span>View All {products.length} Products</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {featuredCategories.map((item, idx) => (
            <div
              key={item.title}
              onClick={() => onNavigate("Products")}
              style={{ animationDelay: `${idx * 100}ms` }}
              className="animate-reveal group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-7 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-2 hover:border-[#1A4D2E]/40 hover:shadow-xl sm:p-8"
            >
              {/* Subtle Corner Radial Glow on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#E8F5EC] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F5EC] text-[#1A4D2E] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#1A4D2E] group-hover:text-white">
                      {item.icon}
                    </span>
                    <span className="rounded-full bg-[#F3FAF4] px-3.5 py-1 text-[11px] font-bold text-[#1A4D2E]">
                      {item.badge}
                    </span>
                  </div>
                  <span className="font-serif text-2xl font-extrabold text-[#1A4D2E]/15 transition-colors duration-300 group-hover:text-[#D4962A]/45">
                    {item.num}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-bold text-[#1A4D2E] transition-colors group-hover:text-[#123821]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#EDF5EF] pt-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4962A] transition-colors group-hover:text-[#1A4D2E]">
                  Explore Range
                </span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3FAF4] text-xs font-bold text-[#1A4D2E] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#1A4D2E] group-hover:text-white">
                  →
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          SHOWROOM CONSULTATION CALL-TO-ACTION BANNER
          ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-[#1A4D2E]/15 bg-gradient-to-br from-[#1A4D2E] via-[#164227] to-[#0F2F1B] p-8 text-white shadow-[0_24px_60px_-15px_rgba(26,77,46,0.35)] sm:p-12">
          {/* Decorative Ambient Gold Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#D4962A]/25 blur-3xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5C56B]">
                Homeowners • Architects • Contractors
              </span>
              <h2 className="mt-4 font-serif text-3xl font-extrabold leading-tight sm:text-4xl">
                Planning a Modular Kitchen, Wardrobe, or Full Home Interior?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                Share your material list or visit our showroom for physical
                laminate folders, thickness samples, and competitive site rates.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate("Contact")}
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#D4962A] px-7 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#1A4D2E] active:scale-95"
              >
                <span>Request Instant Quote</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("About")}
                className="rounded-full border border-white/25 bg-white/10 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:bg-white/20"
              >
                About Our Showroom
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
