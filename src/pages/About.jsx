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
      desc: "Every plywood sheet, laminate, adhesive, and hardware fitting is sourced directly from authorized brand partners with full manufacturer warranty.",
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
      <style>{`
        @keyframes aboutBtnShimmer {
          0% { transform: translateX(-130%) skewX(-20deg); }
          60%, 100% { transform: translateX(250%) skewX(-20deg); }
        }
        .about-shimmer {
          animation: aboutBtnShimmer 3.4s ease-in-out infinite;
        }
      `}</style>

      {/* =========================================================
          TOP SHOWCASE: Editorial Story + 3D Architectural Arch Visual
          ========================================================= */}
      <section className="grid items-center gap-12 lg:grid-cols-12">
        {/* Left Story */}
        <div className="lg:col-span-6">
          <div
            style={{ animationDelay: "40ms" }}
            className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-[#DCECE0] bg-white/95 px-4 py-1.5 shadow-2xs backdrop-blur-xs"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2E7D32]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
              Our Story • {SHOP_INFO.shortName}
            </span>
          </div>

          <h1
            style={{ animationDelay: "120ms" }}
            className="animate-reveal mt-6 font-serif text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl"
          >
            <span className="block text-[#1A4D2E]">Crafting Spaces</span>
            <span className="block text-[#D4962A]">With Trusted</span>
            <span className="inline-block text-[#1A4D2E]">
              Materials<span className="text-[#D4962A]">.</span>
            </span>
          </h1>

          <div className="animate-draw-line mt-4 h-1 w-44 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

          <p
            style={{ animationDelay: "200ms" }}
            className="animate-reveal mt-6 text-base leading-relaxed text-slate-600"
          >
            <strong className="font-bold text-[#1A4D2E]">{SHOP_INFO.name}</strong>{" "}
            is a complete plywood, decorative laminate, and architectural hardware
            destination built for homeowners, carpenters, interior designers, and
            builders.
          </p>

          <p
            style={{ animationDelay: "260ms" }}
            className="animate-reveal mt-3.5 text-base leading-relaxed text-slate-600"
          >
            From structural{" "}
            <strong className="font-semibold text-[#1A4D2E]">
              IS:710 BWP marine plywood
            </strong>{" "}
            and flush doors to telescopic drawer channels, hydraulic bed systems,
            mortise handles, and bath accessories, we bring every interior
            essential under one roof.
          </p>

          {/* Luxury CTA Buttons Matching Home.jsx */}
          <div
            style={{ animationDelay: "320ms" }}
            className="animate-reveal mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => onNavigate("Products")}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#1A4D2E] py-3.5 pr-4 pl-7 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(26,77,46,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-8px_rgba(212,150,42,0.45)] active:scale-95"
            >
              <span
                aria-hidden="true"
                className="about-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#D4962A] to-[#C4861E] transition-transform duration-300 ease-out group-hover:translate-x-0"
              />
              <span className="relative z-10">Explore Our Range</span>
              <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#1A4D2E]">
                →
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate("Contact")}
              className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border-2 border-[#1A4D2E]/25 bg-white/90 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A4D2E] shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1A4D2E] hover:text-white hover:shadow-lg active:scale-95"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 translate-y-full bg-[#1A4D2E] transition-transform duration-300 ease-out group-hover:translate-y-0"
              />
              <span className="relative z-10">Visit Showroom</span>
              <span className="relative z-10 text-sm text-[#D4962A] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white">
                ↗
              </span>
            </button>
          </div>
        </div>

        {/* Right: 3D Tilting Architectural Arch Frame + Floating Badges */}
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ animationDelay: "160ms" }}
          className="animate-reveal relative flex items-center justify-center py-6 lg:col-span-6"
        >
          {/* Outer Dashed Architectural Arch Frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[380px] w-[315px] rounded-t-full rounded-b-[3.6rem] border border-dashed border-[#D4962A]/40 sm:h-[475px] sm:w-[390px]"
          />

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
            className="group relative z-10 h-[290px] w-[235px] overflow-hidden rounded-t-full rounded-b-[2.4rem] border-[10px] border-white bg-[#D7E8DC] shadow-[0_28px_65px_-15px_rgba(26,77,46,0.26)] transition-transform duration-200 ease-out sm:h-[370px] sm:w-[295px]"
          >
            <img
              src="products/About.png"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = "/products/mortise-handles.png";
              }}
              alt="Stacked Marine Plywood & Hardwood Sheets"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#1A4D2E]/25 via-transparent to-white/25" />
          </div>

          {/* Top-Right Floating Assurance Pill */}
          <div className="animate-float-reverse absolute top-8 right-2 z-20 hidden items-center gap-2.5 rounded-2xl border border-[#DCECE0] bg-white/95 px-4 py-3 shadow-[0_14px_34px_-10px_rgba(26,77,46,0.16)] backdrop-blur-xs sm:flex sm:right-4">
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
                Direct Brand Stock
              </p>
              <p className="text-[10px] font-medium text-slate-500">
                IS:710 & IS:303 Certified
              </p>
            </div>
          </div>

          {/* Bottom-Left Floating Showroom Hours Card */}
          <div className="animate-float-slow absolute bottom-4 left-2 z-20 rounded-2xl border border-[#E3EFE6] bg-white/95 px-5 py-4 shadow-[0_18px_40px_-10px_rgba(26,77,46,0.18)] backdrop-blur-xs transition-transform duration-300 hover:scale-105 sm:left-6">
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
          {
            value: `${AUTHORIZED_BRANDS.length}+`,
            label: "Authorized Brand Partners",
          },
          { value: "400+", label: "Laminate Finishes" },
          { value: "100%", label: "ISI Certified Plywood" },
          { value: "7 Days", label: "Showroom Support" },
        ].map((stat, idx) => (
          <div
            key={stat.label}
            style={{ animationDelay: `${idx * 80}ms` }}
            className="animate-reveal group relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-6 text-center shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-lg"
          >
            <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 group-hover:w-full" />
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
              className="animate-reveal group relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-7 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-2 hover:border-[#1A4D2E]/40 hover:shadow-xl sm:p-8"
            >
              {/* Top Gradient Accent Bar */}
              <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 group-hover:w-full" />

              {/* Soft Corner Radial Glow on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#E8F5EC] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8F5EC] font-serif text-sm font-extrabold text-[#1A4D2E] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#1A4D2E] group-hover:text-white">
                  {item.num}
                </span>
                <span className="h-2 w-2 rounded-full bg-[#D4962A] transition-transform duration-300 group-hover:scale-150" />
              </div>

              <h3 className="mt-5 font-serif text-2xl font-bold text-[#1A4D2E] transition-colors group-hover:text-[#123821]">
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
      <section className="relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-8 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:border-[#1A4D2E]/30 hover:shadow-lg sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-[#E8F5EC]/70 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Authorized Brand Partners
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
              Direct Dealerships Across Top Interior Brands
            </h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {AUTHORIZED_BRANDS.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => onNavigate("Products")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-4 py-1.5 text-xs font-bold text-[#1A4D2E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:bg-[#1A4D2E] hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4962A]" />
                  <span>{brand}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate("Contact")}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-[#1A4D2E] py-4 pr-4 pl-7 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(26,77,46,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
            >
              <span
                aria-hidden="true"
                className="about-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#D4962A] to-[#C4861E] transition-transform duration-300 ease-out group-hover:translate-x-0"
              />
              <span className="relative z-10">Get In Touch</span>
              <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#1A4D2E]">
                →
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
