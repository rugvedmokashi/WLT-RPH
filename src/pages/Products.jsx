import { useState } from "react";
import { CATEGORIES, AUTHORIZED_BRANDS, SHOP_INFO } from "../data/rsdata";

export default function Products({ products, onEnquireProduct }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewItem, setQuickViewItem] = useState(null);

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

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-14 sm:px-6 lg:px-8">
      {/* =========================================================
          EDITORIAL HEADER & FILTER CONTROLS
          ========================================================= */}
      <div className="animate-reveal flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#DCECE0] bg-white px-4 py-1.5 shadow-2xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#4CAF50]" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A4D2E]">
              Complete Showroom Catalog ({products.length} Items)
            </span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            <span className="text-[#1A4D2E]">Plywood, </span>
            <span className="text-[#D4962A]">Laminates & </span>
            <span className="text-[#1A4D2E]">
              Hardware<span className="text-[#D4962A]">.</span>
            </span>
          </h1>

          <div className="animate-draw-line mt-4 h-1 w-40 rounded-full bg-gradient-to-r from-[#1A4D2E] via-[#1A4D2E] to-[#D4962A]" />

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Filter by category or authorized brand. Click{" "}
            <strong className="font-semibold text-[#1A4D2E]">Quick View</strong>{" "}
            for full details or{" "}
            <strong className="font-semibold text-[#1A4D2E]">Enquire Now</strong>{" "}
            for instant rates.
          </p>
        </div>

                {/* Search & Brand Filter Bar */}
        <div className="flex flex-col gap-2.5 rounded-2xl border border-[#DCECE0] bg-white/90 p-2.5 shadow-2xs backdrop-blur-xs sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search plywood, Hettich, locks..."
              className="h-11 w-full rounded-xl border border-[#DCECE0] bg-[#F6FBF7] pr-9 pl-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1A4D2E] focus:bg-white focus:outline-none sm:w-64"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-sm font-bold text-slate-400 hover:text-slate-700"
              >
                ×
              </button>
            )}
          </div>

          <div className="relative shrink-0">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="h-11 w-full cursor-pointer appearance-none rounded-xl border border-[#DCECE0] bg-[#F6FBF7] pr-10 pl-4 text-sm font-bold text-[#1A4D2E] focus:border-[#1A4D2E] focus:bg-white focus:outline-none sm:w-48"
            >
              <option value="All">All Brands ({AUTHORIZED_BRANDS.length})</option>
              {AUTHORIZED_BRANDS.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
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
      <div className="flex flex-wrap items-center gap-2">
        {CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 ${
                active
                  ? "bg-[#1A4D2E] text-white shadow-sm"
                  : "border border-[#DCECE0] bg-white/90 text-slate-700 hover:border-[#1A4D2E] hover:text-[#1A4D2E]"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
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
        <div className="rounded-3xl border border-[#DCECE0] bg-white/90 p-14 text-center shadow-2xs backdrop-blur-xs">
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
            className="mt-5 rounded-full bg-[#1A4D2E] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#D4962A]"
          >
            Reset All Filters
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
                className="animate-reveal group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#DCECE0] bg-white/95 shadow-2xs backdrop-blur-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1A4D2E]/35 hover:shadow-xl"
              >
                <div>
                  {/* Image Header */}
                  <div
                    onClick={() => setQuickViewItem(item)}
                    className="relative h-52 w-full cursor-pointer overflow-hidden bg-[#E5F2E8]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />

                    {/* Top Left Brand Badge */}
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1A4D2E]/90 px-3.5 py-1 text-[11px] font-bold tracking-wide text-white backdrop-blur-xs">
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
                          available ? "bg-[#22C55E]" : "bg-slate-400"
                        }`}
                      />
                      {available ? "In Stock" : "On Order"}
                    </span>

                    {/* Bottom Left Unit Tag */}
                    <span className="absolute bottom-3.5 left-3.5 rounded-full bg-white/95 px-3 py-0.5 text-[11px] font-bold text-slate-800">
                      Unit: {item.unit}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 pb-4">
                    <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D4962A]">
                      {item.category}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-bold leading-snug text-[#1A4D2E]">
                      {item.name}
                    </h3>

                    {/* Spec Pills */}
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {specTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#E3EFE6] bg-[#F5FAF6] px-2.5 py-1 text-[11px] font-medium text-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex items-center gap-2.5 px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => setQuickViewItem(item)}
                    className="rounded-full border border-[#CBE0D1] bg-[#F5FAF6] px-4 py-2.5 text-xs font-bold text-[#1A4D2E] transition hover:border-[#1A4D2E] hover:bg-white"
                  >
                    Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onEnquireProduct(`${item.name} (${item.brand})`)
                    }
                    className="flex-1 rounded-full bg-[#1A4D2E] py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#D4962A]"
                  >
                    Enquire Now →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* =========================================================
          INTERACTIVE AUTHORIZED BRANDS STRIP
          ========================================================= */}
      <div className="rounded-3xl border border-[#DCECE0] bg-white/90 p-7 shadow-2xs backdrop-blur-xs sm:p-9">
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              Filter By Brand
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-[#1A4D2E]">
              Authorized Brands We Stock
            </h2>
          </div>
          {selectedBrand !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedBrand("All")}
              className="text-xs font-bold text-[#D4962A] hover:underline"
            >
              Show All Brands
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          {AUTHORIZED_BRANDS.map((brand) => (
            <button
              key={brand}
              type="button"
              onClick={() => {
                setSelectedBrand(brand);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                selectedBrand === brand
                  ? "border-[#1A4D2E] bg-[#1A4D2E] text-white shadow-sm"
                  : "border-[#DCECE0] bg-[#F3FAF4] text-[#1A4D2E] hover:border-[#1A4D2E]"
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* =========================================================
          PRODUCT QUICK-VIEW MODAL
          ========================================================= */}
      {quickViewItem && (
        <div
          onClick={() => setQuickViewItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-reveal relative w-full max-w-xl overflow-hidden rounded-3xl border border-[#DCECE0] bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setQuickViewItem(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-lg font-bold text-slate-700 shadow-sm hover:bg-[#1A4D2E] hover:text-white"
            >
              ×
            </button>

            <div className="h-60 w-full bg-[#E5F2E8]">
              <img
                src={quickViewItem.image}
                alt={quickViewItem.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#1A4D2E] px-3 py-1 text-xs font-bold text-white">
                  {quickViewItem.brand}
                </span>
                <span className="rounded-full bg-[#E8F5EC] px-3 py-1 text-xs font-bold text-[#1A4D2E]">
                  {quickViewItem.category}
                </span>
                <span className="rounded-full border border-[#DCECE0] px-3 py-1 text-xs font-semibold text-slate-600">
                  Unit: {quickViewItem.unit}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-bold text-[#1A4D2E]">
                {quickViewItem.name}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {quickViewItem.spec}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    const label = `${quickViewItem.name} (${quickViewItem.brand})`;
                    setQuickViewItem(null);
                    onEnquireProduct(label);
                  }}
                  className="flex-1 rounded-full bg-[#1A4D2E] py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#D4962A]"
                >
                  Request Rate Quote
                </button>

                <a
                  href={`https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${SHOP_INFO.name}, please share rates and availability for ${quickViewItem.name} (${quickViewItem.brand}).`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 rounded-full bg-[#22C55E] py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-emerald-600"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
