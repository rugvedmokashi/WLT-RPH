import { useState } from "react";
import { SHOP_INFO, AUTHORIZED_BRANDS } from "../data/rsdata";

export default function About({ onNavigate }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 14,
      rotateY: x * 14,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const values = [
    {
      num: "01",
      title: "100% Genuine Branded Stock",
      desc: "Every plywood sheet, laminate, adhesive, and lock system is sourced directly from authorized brand distributors with full manufacturer warranty.",
    },
    {
      num: "02",
      title: "Complete Shade & Edge Matching",
      desc: "Select from 400+ laminate textures and pick up exact color-matched PVC lipping patti and adhesives in the same visit.",
    },
    {
      num: "03",
      title: "Architect & Carpenter Desk",
      desc: "Dedicated support for carpenter material lists (BOQs), technical hardware sizing, and fast wholesale quotation turnaround.",
    },
    {
      num: "04",
      title: "Careful Handling & Site Dispatch",
      desc: "Sheets and architectural fittings are inspected before dispatch and delivered safely to homes, workshops, and construction sites.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-14 sm:px-6 lg:px-8">
      {/* =========================================================
          TOP SHOWCASE: Editorial Story + 3D Architectural Arch Visual
          ========================================================= */}
      <section className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Story */}
        <div className="animate-reveal lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCECE0] bg-white px-4 py-1.5 shadow-2xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
              Our Story • {SHOP_INFO.shortName}
            </span>
          </div>

          <h1 className="mt-6 font-serif text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
            <span className="block text-[#1A4D2E]">Crafting Spaces</span>
            <span className="block text-[#D4962A]">With Trusted</span>
            <span className="inline-block text-[#1A4D2E]">
              Materials<span className="text-[#D4962A]">.</span>
            </span>
          </h1>

          <div className="animate-draw-line mt-4 h-1 w-44 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

          <p className="mt-6 text-base leading-relaxed text-slate-600">
            <strong className="font-bold text-[#1A4D2E]">{SHOP_INFO.name}</strong>{" "}
            is a complete plywood, decorative laminate, and architectural hardware
            destination built for homeowners, carpenters, interior designers, and
            builders.
          </p>

          <p className="mt-3.5 text-base leading-relaxed text-slate-600">
            From structural <strong className="font-semibold text-[#1A4D2E]">IS:710 BWP marine plywood</strong> and
            flush doors to German soft-close fittings, curtain rods, and bath
            accessories, we bring every interior essential under one roof.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate("Products")}
              className="group inline-flex items-center gap-2 rounded-full bg-[#1A4D2E] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#133A22]"
            >
              <span>Explore Our Range</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("Contact")}
              className="rounded-full border border-[#CBE0D1] bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A4D2E] shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A4D2E]"
            >
              Visit Showroom
            </button>
          </div>
        </div>

        {/* Right: 3D Tilting Architectural Arch Frame + Floating Badge */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative flex items-center justify-center py-6 lg:col-span-6"
        >
          {/* Outer Concentric Breathing Arch Halos */}
          <div
            aria-hidden="true"
            className="animate-ring-breathe-delayed absolute h-[355px] w-[290px] rounded-t-full rounded-b-[3.25rem] border border-white/85 bg-white/30 sm:h-[445px] sm:w-[360px]"
          />
          <div
            aria-hidden="true"
            className="animate-ring-breathe absolute h-[320px] w-[260px] rounded-t-full rounded-b-[2.85rem] border border-[#DCECE0] bg-[#E3F2E7]/65 sm:h-[405px] sm:w-[325px]"
          />

          {/* 3D Tilting Architectural Arch Frame */}
          <div
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
            }}
            className="relative z-10 h-[290px] w-[235px] overflow-hidden rounded-t-full rounded-b-[2.4rem] border-[10px] border-white bg-[#D7E8DC] shadow-[0_25px_60px_-15px_rgba(26,77,46,0.22)] transition-transform duration-200 ease-out sm:h-[370px] sm:w-[295px]"
          >
            <img
              src="https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&w=900&q=85"
              alt="Stacked Marine Plywood & Hardwood Sheets"
              className="h-full w-full object-cover"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1A4D2E]/20 via-transparent to-white/20" />
          </div>

          {/* Floating Showroom Card */}
          <div className="animate-float-slow absolute bottom-4 left-2 z-20 rounded-2xl border border-[#E3EFE6] bg-white/95 px-5 py-4 shadow-[0_18px_40px_-10px_rgba(26,77,46,0.16)] backdrop-blur-xs sm:left-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#D4962A]">
              SHOWROOM HOURS
            </p>
            <p className="mt-1 font-serif text-base font-extrabold text-[#1A4D2E]">
              Open All 7 Days
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-500">
              {SHOP_INFO.timings}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          STATS STRIP
          ========================================================= */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { value: `${AUTHORIZED_BRANDS.length}+`, label: "Authorized Brands" },
          { value: "400+", label: "Laminate Finishes" },
          { value: "100%", label: "ISI Certified Plywood" },
          { value: "7 Days", label: "Showroom Support" },
        ].map((stat, idx) => (
          <div
            key={stat.label}
            style={{ animationDelay: `${idx * 80}ms` }}
            className="animate-reveal rounded-3xl border border-[#DCECE0] bg-white/90 p-6 text-center shadow-2xs backdrop-blur-xs transition hover:-translate-y-1 hover:border-[#1A4D2E]/30"
          >
            <p className="font-serif text-3xl font-extrabold text-[#1A4D2E]">
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#D4962A]">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* =========================================================
          4 CORE PILLARS (2x2 Architectural Grid)
          ========================================================= */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
            Why Builders & Homeowners Trust Us
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#1A4D2E] sm:text-4xl">
            Built on Quality, Transparency & Service
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {values.map((item, idx) => (
            <div
              key={item.num}
              style={{ animationDelay: `${idx * 90}ms` }}
              className="animate-reveal group rounded-3xl border border-[#DCECE0] bg-white/90 p-7 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-lg sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E8F5EC] font-serif text-sm font-extrabold text-[#1A4D2E] transition-colors group-hover:bg-[#1A4D2E] group-hover:text-white">
                  {item.num}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#D4962A]" />
              </div>
              <h3 className="mt-5 font-serif text-2xl font-bold text-[#1A4D2E]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          AUTHORIZED BRANDS + CTA BANNER
          ========================================================= */}
      <section className="rounded-3xl border border-[#DCECE0] bg-white/90 p-8 shadow-2xs backdrop-blur-xs sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Authorized Brand Partners
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
              Direct Dealerships Across Top Interior Brands
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {AUTHORIZED_BRANDS.map((brand) => (
                <span
                  key={brand}
                  className="rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-4 py-1.5 text-xs font-bold text-[#1A4D2E]"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("Contact")}
              className="rounded-full bg-[#1A4D2E] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D4962A]"
            >
              Get In Touch →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
