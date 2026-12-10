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

  const featuredCategories = [
    {
      title: "Plywood & Blockboards",
      desc: "BWP Marine IS:710, MR Commercial IS:303, and calibrated hardwood boards built for zero-warp strength.",
      badge: "CenturyPly & More",
    },
    {
      title: "Decorative Laminates",
      desc: "High-gloss, matte, suede, and anti-fingerprint 1mm & 1.25mm sheets in 400+ modern textures.",
      badge: "Merino • Royale Touche • Virgo",
    },
    {
      title: "Flush Doors & MDF",
      desc: "Heavy-duty pine core flush doors and smooth CNC-grade plain & pre-laminated MDF boards.",
      badge: "30mm / 35mm Ready Stock",
    },
    {
      title: "Architectural & Bath Hardware",
      desc: "Soft-close hydraulic hinges, mortise locks, SS 304 curtain rods, and chrome bath fittings.",
      badge: "Hettich • Godrej • Europa",
    },
  ];

  return (
    <div className="space-y-20 pb-20">
      {/*  HERO SECTION (Mint Gradient + Serif Split + 3D Halo Circle)*/}
            <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24">

        {/* Drifting Subtle Botanical Leaf Outlines */}
        <svg
          aria-hidden="true"
          className="animate-float-reverse pointer-events-none absolute top-14 left-1/2 h-14 w-14 text-[#1A4D2E]/10"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
        </svg>

        <svg
          aria-hidden="true"
          className="animate-float-slow pointer-events-none absolute bottom-16 left-[42%] h-10 w-10 text-[#D4962A]/20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        </svg>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* LEFT COLUMN: Pill + Two-Tone Editorial Serif Headline */}
          <div className="animate-reveal lg:col-span-6">
            {/* Top Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#DCECE0] bg-white px-4 py-1.5 shadow-2xs">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#4CAF50]" />
              <svg
                className="h-3.5 w-3.5 text-[#2E7D32]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              </svg>
              <span className="text-xs font-semibold text-slate-700">
                {SHOP_INFO.address}
              </span>
            </div>

            {/* 3-Line Two-Tone Editorial Serif Headline */}
            <h1 className="mt-7 font-serif text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-[64px]">
              <span className="block text-[#1A4D2E]">Trusted Plywood</span>
              <span className="block text-[#D4962A]">Laminates &</span>
              <span className="inline-block text-[#1A4D2E]">
                Hardware<span className="text-[#D4962A]">.</span>
              </span>
              </h1>


            {/* Signature Dual-Tone Drawing Underline */}
            <div className="animate-draw-line mt-4 h-1 w-48 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

            {/* Subcopy with Bold Highlights */}
            <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Discover architectural-grade plywood, laminates & fittings.{" "}
              <strong className="font-bold text-[#1A4D2E]">
                ISI-certified & termite-proof.
              </strong>{" "}
              Curated from leading brands and ready for fast site delivery.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate("Products")}
                className="group inline-flex items-center gap-2 rounded-full bg-[#1A4D2E] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#133A22]"
              >
                <span>Explore Catalog</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate("Contact")}
                className="rounded-full border border-[#CBE0D1] bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A4D2E] shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A4D2E]"
              >
                Get Free Estimate
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: 3D Interactive Circular Showcase + Concentric Rings */}
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex items-center justify-center py-8 lg:col-span-6"
          >
            {/* Outer Concentric Breathing Halo Rings */}
            <div
              aria-hidden="true"
              className="animate-ring-breathe-delayed absolute h-[340px] w-[340px] rounded-full border border-white/80 bg-white/25 sm:h-[450px] sm:w-[450px]"
            />
            <div
              aria-hidden="true"
              className="animate-ring-breathe absolute h-[300px] w-[300px] rounded-full border border-[#DCECE0] bg-[#E3F2E7]/60 sm:h-[400px] sm:w-[400px]"
            />

            {/* 3D Tilting Main Circular Photo Frame */}
            <div
              style={{
                transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              }}
              className="relative z-10 h-[265px] w-[265px] rounded-full border-[10px] border-white bg-[#D7E8DC] shadow-[0_25px_60px_-15px_rgba(26,77,46,0.25)] transition-transform duration-200 ease-out sm:h-[345px] sm:w-[345px]"
            >
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85"
                alt="Luxury Wood & Laminate Interior"
                className="h-full w-full rounded-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-[#1A4D2E]/20 via-transparent to-white/20" />
            </div>

            {/* Floating Levitating Spec Card (Matches Right Card in Reference) */}
            <div className="animate-float-slow absolute right-1 top-1/2 z-20 -translate-y-1/2 rounded-2xl border border-[#E3EFE6] bg-white/95 px-5 py-4 shadow-[0_18px_40px_-10px_rgba(26,77,46,0.16)] backdrop-blur-xs sm:right-2">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                AUTHORIZED STOCK
              </p>
              <p className="mt-1 font-serif text-2xl font-extrabold text-[#1A4D2E] sm:text-3xl">
                {AUTHORIZED_BRANDS.length}+ Brands
              </p>
              <p className="text-xs font-medium text-slate-400">
                {products.length} Core Categories
              </p>
              <span className="mt-2 inline-block rounded-full bg-[#E3F4E8] px-3 py-0.5 text-[11px] font-bold text-[#1A4D2E]">
                IS:710 Certified
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          INFINITE AUTHORIZED BRANDS MARQUEE
          ========================================================= */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl border border-[#DCECE0] bg-white py-5 shadow-2xs">
          <p className="mb-3 text-center text-[10px] font-bold uppercase tracking-[0.25em] text-[#D4962A]">
            Authorized Dealers For Leading Brands
          </p>
          <div className="relative flex overflow-hidden">
            <div className="animate-marquee gap-4">
              {[...AUTHORIZED_BRANDS, ...AUTHORIZED_BRANDS].map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="mx-2 inline-flex items-center gap-2 rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-5 py-2 text-xs font-bold text-[#1A4D2E]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4962A]" />
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FEATURED PRODUCT CATEGORIES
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
            className="text-xs font-bold uppercase tracking-wider text-[#1A4D2E] hover:text-[#D4962A]"
          >
            View All {products.length} Products →
          </button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {featuredCategories.map((item, idx) => (
            <div
              key={item.title}
              style={{ animationDelay: `${idx * 100}ms` }}
              className="animate-reveal group flex flex-col justify-between rounded-3xl border border-[#DCECE0] bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/30 hover:shadow-lg"
            >
              <div>
                <span className="inline-block rounded-full bg-[#E8F5EC] px-3.5 py-1 text-[11px] font-bold text-[#1A4D2E]">
                  {item.badge}
                </span>
                <h3 className="mt-4 font-serif text-2xl font-bold text-[#1A4D2E]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onNavigate("Products")}
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4962A] transition-colors group-hover:text-[#1A4D2E]"
              >
                <span>Explore Range</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
