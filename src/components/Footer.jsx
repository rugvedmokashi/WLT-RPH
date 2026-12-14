import { SHOP_INFO } from "../data/rsdata";

const DIVISIONS = [
  "Plywood & Blockboards",
  "Decorative Laminates",
  "Flush Doors & MDF",
  "Architectural & Bath Hardware",
];

export default function Footer({ onNavigate }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-20 border-t border-[#DCECE0] bg-white/95 text-slate-700 backdrop-blur-md">
      {/* Subtle Top Gold & Emerald Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4962A]/75 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-10 lg:px-8">
        {/* Clean 3-Column Architectural Grid */}
        <div className="grid gap-10 border-b border-[#E6F1E9] pb-12 md:grid-cols-12">
          {/* Column 1: Brand Identity (5 Cols) */}
          <div className="space-y-4 md:col-span-5">
            <div className="flex items-center gap-3.5">
              {/* Clean Leaf-Free RPH Monogram */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E6D5B8] bg-gradient-to-br from-[#FBF2E1] to-[#F3E1BF] shadow-2xs">
                <span className="inset-1 absolute rounded-full border border-[#1A4D2E]/10" />
                <span className="font-serif text-sm font-extrabold tracking-tight text-[#1A4D2E]">
                  {SHOP_INFO.shortName}
                </span>
              </div>

              <div>
                <p className="font-serif text-xl font-bold tracking-tight text-[#1A4D2E]">
                  {SHOP_INFO.name}
                </p>
                <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#D4962A]">
                  {SHOP_INFO.tagline}
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Architectural plywood, decorative laminates, and precision
              hardware curated for modern residences and commercial spaces.
            </p>
          </div>

          {/* Column 2: Product Divisions (3 Cols) */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Divisions
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {DIVISIONS.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate("Products")}
                    className="text-left font-medium transition-colors duration-200 hover:text-[#1A4D2E]"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Showroom Location & Hours (4 Cols) */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Showroom
            </p>
            <div className="mt-4 space-y-2.5 text-sm text-slate-600">
              <p>{SHOP_INFO.address}</p>
              <p>{SHOP_INFO.timings}</p>
              <p className="pt-1 text-xs font-semibold tracking-wide text-[#1A4D2E]">
                Authorized Dealer • BIS IS:710 & IS:303 Stock
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar (Clears Floating WhatsApp Button) */}
        <div className="mt-7 flex flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center sm:pr-20">
          <p>
            © {currentYear}{" "}
            <strong className="font-semibold text-[#1A4D2E]">
              {SHOP_INFO.name}
            </strong>
            . All rights reserved.
          </p>
          <p className="font-medium tracking-wider text-slate-500">
            Wholesale & Retail Architectural Supply
          </p>
        </div>
      </div>
    </footer>
  );
}
