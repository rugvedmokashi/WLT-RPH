import { SHOP_INFO } from "../data/rsdata";

export default function Services({ onNavigate }) {
  const services = [
    {
      title: "Drawer Slides & Wardrobe Sliding Systems",
      tag: "Carpenters & Modular Makers",
      desc: "Complete supply of telescopic ball-bearing drawer slides, soft-close channels, wardrobe sliding fittings, and heavy-duty bed hydraulic lift systems.",
      points: [
        "Full-extension & soft-close drawer slides in all sizes",
        "Smooth-glide wardrobe sliding tracks & roller fittings",
        "Heavy-load gas-spring bed hydraulic lift mechanisms",
      ],
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
    },
    {
      title: "Architectural Door Kits & Mortise Handles",
      tag: "Homeowners & Builders",
      desc: "Solid brass door kits, designer mortise handles, tower bolts, aldrops, and high-security locks built for main entrances and interior doors.",
      points: [
        "Complete solid brass door sets & heavy aldrops",
        "Designer mortise handles & multi-pin lock bodies",
        "Antique, satin, matte black & PVD finishes",
      ],
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      ),
    },
    {
      title: "Furniture Hardware, Casters & Carpenter Tools",
      tag: "Workshops & Contractors",
      desc: "Everyday furniture accessories and workshop essentials including swivel caster wheels, cabinet knobs, hinges, and precision carpenter tools.",
      points: [
        "Heavy-duty swivel & brake caster wheels for furniture",
        "Designer drawer knobs, cabinet pulls & hinges",
        "Cutting blades, drill bits & hand tools for site work",
      ],
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
    },
    {
      title: "Curtain Brackets & Bathware Finishing",
      tag: "Interior Styling",
      desc: "Rust-proof curtain brackets, rods, finials, and complete stainless-steel bathroom accessory fittings for modern residential and commercial spaces.",
      points: [
        "Heavy-gauge curtain brackets, supports & finials",
        "Corrosion-resistant SS 304 towel rods & soap holders",
        "Ready-to-mount sets with matching fasteners",
      ],
      icon: (
        <svg
          className="h-6 w-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
  ];

  const standards = [
    {
      badge: "SMOOTH MOTION",
      title: "Drawer Slides, Hydraulics & Sliding Tracks",
      desc: "Precision-engineered telescopic channels, wardrobe sliding rollers, and hydraulic bed lifts tested for silent, heavy-load daily operation.",
    },
    {
      badge: "SOLID BRASS",
      title: "Mortise Handles & Main Door Hardware",
      desc: "Heavy-duty brass door kits, mortise lock sets, aldrops, and tower bolts crafted for long-lasting security and rich architectural finish.",
    },
    {
      badge: "SS 304 GRADE",
      title: "Curtain Brackets, Bathware & Utility Fittings",
      desc: "Rust-resistant curtain hardware, bathroom accessories, caster wheels, knobs, and carpenter tools ready for immediate site dispatch.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
      <style>{`
        @keyframes servicesBtnShimmer {
          0% { transform: translateX(-130%) skewX(-20deg); }
          60%, 100% { transform: translateX(250%) skewX(-20deg); }
        }
        .services-shimmer {
          animation: servicesBtnShimmer 3.4s ease-in-out infinite;
        }
      `}</style>

      {/* =========================================================
          OPEN EDITORIAL HEADER
          ========================================================= */}
      <div className="max-w-3xl">
        <div
          style={{ animationDelay: "40ms" }}
          className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-[#DCECE0] bg-white/95 px-4 py-1.5 shadow-2xs backdrop-blur-xs"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2E7D32]" />
          </span>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
            Trade & Showroom Services
          </span>
        </div>

        <h1
          style={{ animationDelay: "120ms" }}
          className="animate-reveal mt-6 font-serif text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
        >
          <span className="text-[#1A4D2E]">Hardware Guidance, </span>
          <span className="text-[#D4962A]">Supply & </span>
          <span className="text-[#1A4D2E]">
            Site Delivery<span className="text-[#D4962A]">.</span>
          </span>
        </h1>

        <div className="animate-draw-line mt-4 h-1 w-40 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

        <p
          style={{ animationDelay: "200ms" }}
          className="animate-reveal mt-5 max-w-2xl text-base leading-relaxed text-slate-600"
        >
          At{" "}
          <strong className="font-bold text-[#1A4D2E]">{SHOP_INFO.name}</strong>
          , we supply architectural hardware, furniture fittings, locks,
          bathware, and carpenter tools with fast doorstep delivery.
        </p>
      </div>

      {/* =========================================================
          4 DETAILED SERVICE CARDS
          ========================================================= */}
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((srv, idx) => (
          <div
            key={srv.title}
            onClick={() => onNavigate("Contact")}
            style={{ animationDelay: `${idx * 90}ms` }}
            className="animate-reveal group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-7 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-2 hover:border-[#1A4D2E]/40 hover:shadow-xl sm:p-8"
          >
            {/* Top Gradient Accent Bar */}
            <span className="absolute top-0 left-0 h-1 w-0 bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 group-hover:w-full" />

            {/* Subtle Corner Radial Glow on Hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#E8F5EC] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F5EC] text-[#1A4D2E] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:bg-[#1A4D2E] group-hover:text-white">
                  {srv.icon}
                </div>
                <span className="rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-3.5 py-1 text-[11px] font-bold text-[#1A4D2E] transition-colors group-hover:border-[#1A4D2E]/30 group-hover:bg-white">
                  {srv.tag}
                </span>
              </div>

              <h2 className="mt-5 font-serif text-2xl font-bold text-[#1A4D2E] transition-colors group-hover:text-[#123821]">
                {srv.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {srv.desc}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#EDF5EF] pt-4">
                {srv.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-center gap-2.5 text-xs font-medium text-slate-700"
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4962A] transition-transform duration-300 group-hover:scale-125" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#EDF5EF] pt-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D4962A] transition-colors group-hover:text-[#1A4D2E]">
                Enquire About This Service
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F3FAF4] text-xs font-bold text-[#1A4D2E] transition-all duration-300 group-hover:translate-x-1 group-hover:bg-[#1A4D2E] group-hover:text-white">
                →
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* =========================================================
          SHOWROOM QUALITY & STANDARDS SECTION
          ========================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-8 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:border-[#1A4D2E]/30 hover:shadow-lg sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full bg-[#E8F5EC]/70 blur-3xl"
        />

        <div className="relative z-10 max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
            Showroom Quality & Standards
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
            Built for Smooth Function & Lasting Durability
          </h2>
        </div>

        <div className="relative z-10 mt-8 grid gap-6 md:grid-cols-3">
          {standards.map((item, idx) => (
            <div
              key={item.badge}
              style={{ animationDelay: `${idx * 100}ms` }}
              className="animate-reveal group/step relative overflow-hidden rounded-2xl border border-[#DCECE0] bg-[#F3FAF4]/90 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/40 hover:bg-white hover:shadow-md"
            >
              <span className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 group-hover/step:w-full" />

              <span className="inline-block rounded-full bg-[#1A4D2E] px-3.5 py-1 text-xs font-extrabold tracking-widest text-white transition-colors duration-300 group-hover/step:bg-[#D4962A]">
                {item.badge}
              </span>
              <h3 className="mt-4 font-serif text-lg font-bold text-[#1A4D2E]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================
          ESTIMATE CTA BANNER
          ========================================================= */}
      <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-8 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:border-[#1A4D2E]/30 hover:shadow-lg sm:flex-row sm:items-center sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-52 w-52 rounded-full bg-[#E8F5EC]/70 blur-3xl"
        />

        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4962A]">
            Fast Quotation Desk
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
            Have a Hardware or Fittings List Ready?
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Send us your drawer slide, lock, and fitting requirements for
            competitive wholesale or retail pricing.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("Contact")}
          className="group relative z-10 inline-flex shrink-0 items-center gap-3 overflow-hidden rounded-full bg-[#1A4D2E] py-4 pr-4 pl-7 text-xs font-bold uppercase tracking-wider text-white shadow-[0_14px_30px_-8px_rgba(26,77,46,0.35)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg active:scale-95"
        >
          <span
            aria-hidden="true"
            className="services-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#D4962A] to-[#C4861E] transition-transform duration-300 ease-out group-hover:translate-x-0"
          />
          <span className="relative z-10">Request Estimate</span>
          <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white/15 text-sm transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-white group-hover:text-[#1A4D2E]">
            →
          </span>
        </button>
      </div>
    </div>
  );
}
