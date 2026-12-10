import { SHOP_INFO } from "../data/rsdata";

export default function Services({ onNavigate }) {
  const services = [
    {
      title: "Wholesale & Bulk Project Supply",
      tag: "Builders & Contractors",
      desc: "Complete supply of ISI-certified BWP plywood, flush doors, MDF boards, and adhesives for apartments, offices, and commercial sites.",
      points: [
        "Direct wholesale rates on bulk sheets",
        "Scheduled phase-wise site deliveries",
        "Full manufacturer warranty documentation",
      ],
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
          <line x1="12" y1="22.08" x2="12" y2="12" />
        </svg>
      ),
    },
    {
      title: "Laminate & Shade Selection Studio",
      tag: "Architects & Designers",
      desc: "Inspect live sample folders from Merino, Royale Touche, and Virgo with exact matching PVC edge-banding and adhesive pairings.",
      points: [
        "400+ glossy, matte & suede textures",
        "Exact shade-matched lipping patti rolls",
        "Sample swatches for client presentations",
      ],
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      ),
    },
    {
      title: "Modular Kitchen & Wardrobe Fittings",
      tag: "Carpenters & Workshops",
      desc: "Technical selection for Hettich soft-close hydraulic hinges, telescopic channels, Godrej wardrobe locks, and Europa main-door security.",
      points: [
        "Complete kitchen & wardrobe hardware kits",
        "Load-rated channels & 50,000-cycle hinges",
        "14-pin mortise & digital lock solutions",
      ],
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
    },
    {
      title: "Curtain & Bathware Finishing",
      tag: "Homeowners",
      desc: "Rust-proof SS 304 curtain rods, designer brackets, finials, and chrome-plated bathroom accessory sets for complete home styling.",
      points: [
        "Antique, rose-gold & matte SS finishes",
        "Complete 6-piece bathroom accessory sets",
        "Ready-to-install brackets & fittings",
      ],
      icon: (
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Share Your Material List",
      desc: "Bring your carpenter BOQ or send your plywood, laminate, and hardware requirements via WhatsApp or our inquiry form.",
    },
    {
      step: "02",
      title: "Grade & Shade Consultation",
      desc: "We help finalize the right thickness, waterproof grade, matching edge bands, and branded fittings within your budget.",
    },
    {
      step: "03",
      title: "Careful Dispatch to Site",
      desc: "Every sheet and hardware box is checked, packed with edge protection, and delivered promptly to your site.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
      {/* Open Editorial Header (No Box or Border Line) */}
      <div className="animate-reveal max-w-3xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#DCECE0] bg-white px-4 py-1.5 shadow-2xs">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
            Trade & Showroom Services
          </span>
        </div>

        <h1 className="mt-6 font-serif text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
          <span className="text-[#1A4D2E]">Material Guidance, </span>
          <span className="text-[#D4962A]">Supply & </span>
          <span className="text-[#1A4D2E]">
            Site Delivery<span className="text-[#D4962A]">.</span>
          </span>
        </h1>

        <div className="animate-draw-line mt-4 h-1 w-40 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
          At{" "}
          <strong className="font-bold text-[#1A4D2E]">{SHOP_INFO.name}</strong>
          , we support homeowners, carpenters, and interior designers from
          material selection to timely doorstep delivery.
        </p>
      </div>

      {/* 4 Detailed Service Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {services.map((srv, idx) => (
          <div
            key={srv.title}
            style={{ animationDelay: `${idx * 90}ms` }}
            className="animate-reveal group flex flex-col justify-between rounded-3xl border border-[#DCECE0] bg-white/95 p-7 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-lg sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8F5EC] text-[#1A4D2E] transition-colors duration-300 group-hover:bg-[#1A4D2E] group-hover:text-white">
                  {srv.icon}
                </div>
                <span className="rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-3.5 py-1 text-[11px] font-bold text-[#1A4D2E]">
                  {srv.tag}
                </span>
              </div>

              <h2 className="mt-5 font-serif text-2xl font-bold text-[#1A4D2E]">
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
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4962A]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => onNavigate("Contact")}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4962A] transition-colors group-hover:text-[#1A4D2E]"
              >
                <span>Enquire About This Service</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* 3-Step Process Section */}
      <div className="rounded-3xl border border-[#DCECE0] bg-white/95 p-8 shadow-2xs backdrop-blur-xs sm:p-10">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
            Simple Ordering Process
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
            How We Fulfill Your Project
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-[#DCECE0] bg-[#F3FAF4]/90 p-6"
            >
              <span className="inline-block rounded-full bg-[#1A4D2E] px-3 py-1 text-xs font-extrabold tracking-widest text-white">
                {item.step}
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

      {/* Estimate CTA Banner */}
      <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DCECE0] bg-white/95 p-8 shadow-2xs backdrop-blur-xs sm:flex-row sm:items-center sm:p-10">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4962A]">
            Fast Quotation Desk
          </p>
          <h3 className="mt-1 font-serif text-2xl font-bold text-[#1A4D2E] sm:text-3xl">
            Have a Carpenter List or BOQ Ready?
          </h3>
          <p className="mt-1.5 text-sm text-slate-600">
            Send us your material list for competitive wholesale or retail
            pricing.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("Contact")}
          className="shrink-0 rounded-full bg-[#1A4D2E] px-8 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D4962A]"
        >
          Request Estimate →
        </button>
      </div>
    </div>
  );
}
