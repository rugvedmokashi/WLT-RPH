import { useState } from "react";
import ProductDetailsModal from "../components/ProductDetailsModal";
import { CATEGORIES, AUTHORIZED_BRANDS } from "../data/rsdata";

export default function Products({ products, onEnquireProduct }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const priorityFirst = ["Maskot Silver", "Onyx"];
  const priorityLast = ["CenturyPly", "Royale Touche"];

  const sortedBrands = [
    ...priorityFirst.filter((b) => AUTHORIZED_BRANDS.includes(b)),
    ...AUTHORIZED_BRANDS.filter(
      (b) => !priorityFirst.includes(b) && !priorityLast.includes(b)
    ),
    ...priorityLast.filter((b) => AUTHORIZED_BRANDS.includes(b)),
  ];

  const filteredProducts = products.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesBrand =
      selectedBrand === "All" || item.brand === selectedBrand;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.spec.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesBrand && matchesSearch;
  });

  const getCategoryCount = (cat) => {
    if (cat === "All") return products.length;
    return products.filter((p) => p.category === cat).length;
  };

  const getBrandCount = (brand) => {
    if (brand === "All") return products.length;
    return products.filter((p) => p.brand === brand).length;
  };

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      <style>{`
        @keyframes productsBtnShimmer {
          0% { transform: translateX(-130%) skewX(-20deg); }
          60%, 100% { transform: translateX(250%) skewX(-20deg); }
        }
        .products-shimmer {
          animation: productsBtnShimmer 3.4s ease-in-out infinite;
        }
      `}</style>

      {/* =========================================================
          EDITORIAL HEADER & FILTER CONTROLS
          ========================================================= */}
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div
            style={{ animationDelay: "40ms" }}
            className="animate-reveal inline-flex items-center gap-2.5 rounded-full border border-[#DCECE0] bg-white/95 px-4 py-1.5 shadow-2xs backdrop-blur-xs"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4CAF50] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2E7D32]" />
            </span>
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
              Complete Showroom Catalog ({products.length} Items)
            </span>
          </div>

          <h1
            style={{ animationDelay: "120ms" }}
            className="animate-reveal mt-5 font-serif text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl"
          >
            <span className="text-[#1A4D2E]">Plywood, </span>
            <span className="text-[#D4962A]">Laminates & </span>
            <span className="text-[#1A4D2E]">
              Hardware<span className="text-[#D4962A]">.</span>
            </span>
          </h1>

          <div className="animate-draw-line mt-4 h-1 w-40 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

          <p
            style={{ animationDelay: "200ms" }}
            className="animate-reveal mt-4 text-sm leading-relaxed text-slate-600 sm:text-base"
          >
            Filter by category or authorized brand partner. Click{" "}
            <strong className="font-semibold text-[#1A4D2E]">Details</strong>{" "}
            for full technical specs or{" "}
            <strong className="font-semibold text-[#1A4D2E]">Enquire Now</strong>{" "}
            for instant rates.
          </p>
        </div>

        {/* Search & Brand Filter Bar */}
        <div
          style={{ animationDelay: "180ms" }}
          className="animate-reveal flex flex-col gap-2.5 rounded-2xl border border-[#DCECE0] bg-white/95 p-2.5 shadow-2xs backdrop-blur-xs transition-shadow duration-300 hover:shadow-md sm:flex-row sm:items-center"
        >
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search slides, handles, locks, Onyx..."
              className="h-11 w-full rounded-xl border border-[#DCECE0] bg-[#F6FBF7] pr-9 pl-4 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:border-[#1A4D2E] focus:bg-white focus:ring-4 focus:ring-[#1A4D2E]/10 focus:outline-none sm:w-64"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-sm font-bold text-slate-400 transition hover:text-[#1A4D2E]"
              >
                ×
              </button>
            )}
          </div>

          <div className="relative shrink-0">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[#DCECE0] bg-[#F6FBF7] pr-10 pl-4 text-sm font-bold text-[#1A4D2E] transition-all duration-200 focus:border-[#1A4D2E] focus:bg-white focus:ring-4 focus:ring-[#1A4D2E]/10 focus:outline-none sm:w-52"
            >
              <option value="All">All Brands ({sortedBrands.length})</option>
              {sortedBrands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand} ({getBrandCount(brand)})
                </option>
              ))}
            </select>
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#1A4D2E]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>

      {/* =========================================================
          CATEGORY PILLS WITH ITEM COUNTS
          ========================================================= */}
      <div
        style={{ animationDelay: "240ms" }}
        className="animate-reveal flex flex-wrap items-center gap-2"
      >
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 active:scale-95 ${
                active
                  ? "-translate-y-0.5 bg-[#1A4D2E] text-white shadow-md shadow-[#1A4D2E]/20"
                  : "border border-[#DCECE0] bg-white/95 text-slate-700 hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:text-[#1A4D2E] hover:shadow-xs"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] transition-colors ${
                  active
                    ? "bg-white/20 text-white"
                    : "bg-[#E8F5EC] text-[#1A4D2E]"
                }`}
              >
                {getCategoryCount(cat)}
              </span>
            </button>
          );
        })}
      </div>

      {/* =========================================================
          PRODUCT GRID
          ========================================================= */}
      {filteredProducts.length === 0 ? (
        <div className="animate-reveal rounded-3xl border border-[#DCECE0] bg-white/95 p-14 text-center shadow-2xs backdrop-blur-xs">
          <p className="font-serif text-xl font-bold text-[#1A4D2E]">
            No matching products found
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedBrand("All");
              setSearchQuery("");
            }}
            className="group relative mt-6 inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#1A4D2E] px-7 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-95"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#D4962A] to-[#C4861E] transition-transform duration-300 ease-out group-hover:translate-x-0"
            />
            <span className="relative z-10">Reset All Filters</span>
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((item, idx) => {
            const available = item.inStock !== false;
            const specTags = item.spec
              .split("•")
              .map((s) => s.trim())
              .filter(Boolean);

            return (
              <div
                key={item.id}
                style={{ animationDelay: `${(idx % 6) * 70}ms` }}
                className="animate-reveal group/card relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-2 hover:border-[#1A4D2E]/40 hover:shadow-[0_22px_50px_-15px_rgba(26,77,46,0.2)]"
              >
                {/* Top Gradient Accent Bar */}
                <span className="absolute top-0 left-0 z-20 h-1 w-0 bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] transition-all duration-500 group-hover/card:w-full" />

                <div>
                  {/* Image Header */}
                  <div
                    onClick={() => setSelectedProduct(item)}
                    className="relative h-52 w-full cursor-pointer overflow-hidden bg-[#E5F2E8]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

                    {/* Top Left Brand Badge */}
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1A4D2E]/90 px-3.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-2xs backdrop-blur-xs">
                      {item.brand}
                    </span>

                    {/* Top Right Availability */}
                    <span
                      className={`absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold shadow-2xs ${
                        available
                          ? "bg-white/95 text-[#1A4D2E]"
                          : "bg-white/90 text-slate-500"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          available
                            ? "animate-pulse bg-[#22C55E]"
                            : "bg-slate-400"
                        }`}
                      />
                      {available ? "In Stock" : "On Order"}
                    </span>

                    {/* Bottom Left Unit Tag */}
                    <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white/95 px-3 py-0.5 text-[11px] font-bold text-slate-800 shadow-2xs">
                      Unit: {item.unit}
                    </span>

                    {/* Bottom Right Hover Quick-Inspect Pill */}
                    <span className="absolute right-3.5 bottom-3.5 translate-y-2 rounded-full bg-[#1A4D2E]/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white opacity-0 shadow-sm backdrop-blur-xs transition-all duration-300 group-hover/card:translate-y-0 group-hover/card:opacity-100">
                      Specs +
                    </span>
                  </div>

                  {/* Body */}
                  <div className="relative p-6 pb-4">
                    {/* Soft Corner Glow on Hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#E8F5EC] opacity-0 blur-2xl transition-opacity duration-500 group-hover/card:opacity-100"
                    />

                    <span className="relative text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4962A]">
                      {item.category}
                    </span>
                    <h3 className="relative mt-1 font-serif text-xl font-bold leading-snug text-[#1A4D2E] transition-colors group-hover/card:text-[#123821]">
                      {item.name}
                    </h3>

                    {/* Spec Pills */}
                    <div className="relative mt-3.5 flex flex-wrap gap-1.5">
                      {specTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#E3EFE6] bg-[#F5FAF6] px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors group-hover/card:border-[#DCECE0] group-hover/card:bg-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Luxury Card Action Buttons */}
                <div className="flex items-center gap-2.5 px-6 pb-6 pt-2">
                  {/* Secondary Architectural Sweep Button */}
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(item)}
                    className="group/details relative overflow-hidden rounded-full border border-[#CBE0D1] bg-[#F5FAF6] px-4 py-2.5 text-xs font-bold text-[#1A4D2E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:text-white hover:shadow-sm active:scale-95"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 translate-y-full bg-[#1A4D2E] transition-transform duration-300 ease-out group-hover/details:translate-y-0"
                    />
                    <span className="relative z-10">Details</span>
                  </button>

                  {/* Primary Liquid-Sweep + Shimmer Button */}
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireProduct(`${item.name} (${item.brand})`)
                    }
                    className="group/enquire relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#1A4D2E] py-2.5 pr-3 pl-4 text-xs font-bold uppercase tracking-wider text-white shadow-sm shadow-[#1A4D2E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:shadow-[#D4962A]/30 active:scale-95"
                  >
                    <span
                      aria-hidden="true"
                      className="products-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#D4962A] to-[#C4861E] transition-transform duration-300 ease-out group-hover/enquire:translate-x-0"
                    />
                    <span className="relative z-10">Enquire Now</span>
                    <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[11px] transition-all duration-300 group-hover/enquire:translate-x-0.5 group-hover/enquire:bg-white group-hover/enquire:text-[#1A4D2E]">
                      →
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================
          INTERACTIVE AUTHORIZED BRANDS STRIP (TOGGLE ON SECOND TAP)
          ========================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 p-7 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:border-[#1A4D2E]/30 hover:shadow-lg sm:p-9">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -bottom-16 h-52 w-52 rounded-full bg-[#E8F5EC]/70 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Filter By Brand
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A4D2E]">
              Authorized Brand Partners
            </h2>
          </div>
          {selectedBrand !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedBrand("All")}
              className="rounded-full border border-[#D4962A]/30 bg-[#FDF8EE] px-3.5 py-1.5 text-xs font-bold text-[#D4962A] transition hover:bg-[#D4962A] hover:text-white"
            >
              Show All Brands
            </button>
          )}
        </div>

        <div className="relative z-10 mt-5 flex flex-wrap gap-2.5">
          {sortedBrands.map((brand) => {
            const isSelected = selectedBrand === brand;
            const count = getBrandCount(brand);
            return (
              <button
                key={brand}
                type="button"
                onClick={() => {
                  setSelectedBrand(isSelected ? "All" : brand);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                title={
                  isSelected
                    ? "Tap again to show all products"
                    : `Filter by ${brand}`
                }
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all duration-200 active:scale-95 ${
                  isSelected
                    ? "-translate-y-0.5 border-[#1A4D2E] bg-[#1A4D2E] text-white shadow-sm"
                    : "border-[#DCECE0] bg-[#F3FAF4] text-[#1A4D2E] hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:bg-white hover:shadow-xs"
                }`}
              >
                {!isSelected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D4962A]" />
                )}
                <span>{brand}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-white text-[#1A4D2E]"
                  }`}
                >
                  {count}
                </span>
                {isSelected && (
                  <span aria-hidden="true" className="text-[11px] opacity-85">
                    ×
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================
          ANIMATED PRODUCT DETAILS MODAL
          ========================================================= */}
      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={(subject) => onEnquireProduct(subject)}
      />
    </div>
  );
}
