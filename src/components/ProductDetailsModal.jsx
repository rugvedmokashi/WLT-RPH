import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { SHOP_INFO } from "../data/rsdata";

const CATEGORY_SPECS = {
  Plywood: {
    overview:
      "Engineered with selected hardwood veneers and phenol-formaldehyde resin for zero-gap core strength, high screw holding, and long-term moisture resistance.",
    optionLabel: "Select Thickness",
    options: ["19mm", "16mm", "12mm", "9mm", "6mm"],
    specs: [
      { label: "Standard Grade", value: "IS:710 BWP / IS:303 MR" },
      { label: "Sheet Dimensions", value: "8ft × 4ft (2440 × 1220 mm)" },
      { label: "Core Composition", value: "100% Selected Hardwood / Gurjan" },
      { label: "Protection", value: "Termite, Borer & Fungal Proof" },
      { label: "Bonding Resin", value: "Undiluted BWP PF Glue Line" },
      { label: "Warranty", value: "Up to 25 Years Brand Warranty" },
    ],
    applications: [
      "Modular Kitchen Carcasses",
      "Wardrobes & Lofts",
      "Bathroom Vanities",
      "TV Units & Wall Paneling",
    ],
    showroomTip:
      "Full 8×4 ft sheets and calibrated thicknesses are ready for immediate site dispatch.",
  },
  Laminates: {
    overview:
      "High-pressure decorative laminate sheets crafted for superior scratch, stain, and heat resistance across modern residential and commercial interiors.",
    optionLabel: "Select Surface Finish",
    options: [
      "Suede / Matte",
      "High-Gloss",
      "Natural Woodgrain",
      "Anti-Fingerprint",
    ],
    specs: [
      { label: "Sheet Thickness", value: "1.0mm / 1.25mm Heavy Grade" },
      { label: "Sheet Dimensions", value: "8ft × 4ft (2440 × 1220 mm)" },
      { label: "Surface Shield", value: "Abrasion, Stain & Heat Resistant" },
      { label: "Catalog Range", value: "400+ Textures & Solid Shades" },
      { label: "Edge Matching", value: "Exact PVC Lipping Patti Available" },
      { label: "Maintenance", value: "Non-Porous • Easy Wipe Clean" },
    ],
    applications: [
      "Wardrobe Shutters",
      "Kitchen Cabinets",
      "Office Workstations",
      "Interior Wall Cladding",
    ],
    showroomTip:
      "Visit our showroom to inspect physical shade folders and pick up color-matched PVC edge bands together.",
  },
  "Flush Doors": {
    overview:
      "Kiln-seasoned solid pinewood blockboard core doors with high-density face veneers for warp-free alignment and heavy mortise lock holding.",
    optionLabel: "Select Door Thickness",
    options: ["30mm", "32mm", "35mm", "38mm"],
    specs: [
      { label: "ISI Certification", value: "IS:2202 (Part 1) Certified" },
      { label: "Timber Core", value: "Kiln-Seasoned Solid Pine Battens" },
      { label: "Screw Holding", value: "High Edge & Face Retention" },
      { label: "Weather Rating", value: "Boiling Water & Warp Resistant" },
      { label: "Surface Prep", value: "Ready for Laminate, Veneer or Paint" },
      { label: "Warranty", value: "15 Years Manufacturer Warranty" },
    ],
    applications: [
      "Main Entrance Doors",
      "Bedroom Doors",
      "Bathroom & Balcony Doors",
      "Commercial Cabins",
    ],
    showroomTip:
      "Custom door heights and widths can be arranged alongside matching mortise locks and heavy hinges.",
  },
  MDF: {
    overview:
      "Uniform-density engineered fiberboard designed for precision CNC jali routing, smooth membrane pressing, and seamless PU or duco paint finishes.",
    optionLabel: "Select Board Thickness",
    options: ["18mm", "12mm", "8mm", "5.5mm"],
    specs: [
      { label: "Board Grade", value: "Interior & Exterior HDHMR / MDF" },
      { label: "Sheet Size", value: "8ft × 4ft Standard Board" },
      { label: "Surface Quality", value: "Calibrated Ultra-Smooth Face" },
      { label: "Machinability", value: "Clean CNC Routing & Edge Profiling" },
      { label: "Internal Bond", value: "High Uniform Fiber Density" },
      { label: "Variants", value: "Plain & Pre-Laminated Shades" },
    ],
    applications: [
      "CNC Jali & Partitions",
      "PU / Duco Painted Shutters",
      "Wall Moldings & Panels",
      "Drawer Bottoms & Back Panels",
    ],
    showroomTip:
      "Available in both raw paint-grade boards and single/double-side pre-laminated finishes.",
  },
  "Lipping Patti": {
    overview:
      "Flexible, color-matched PVC edge-banding tapes engineered to seal exposed plywood and MDF edges cleanly against moisture and impact chipping.",
    optionLabel: "Select Width × Thickness",
    options: ["22mm × 0.8mm", "22mm × 2.0mm", "30mm × 2.0mm", "45mm × 2.0mm"],
    specs: [
      { label: "Material", value: "Virgin Flexible PVC Polymer" },
      { label: "Roll Length", value: "50 Meters Standard Roll" },
      { label: "Shade Matching", value: "Matched to Merino & Royale Touche" },
      { label: "Adhesive Compat.", value: "Hot-Melt Machine & Manual Glue" },
      { label: "Edge Protection", value: "Moisture & Chipping Sealed" },
      { label: "Finish", value: "Smooth Trimmable Radius" },
    ],
    applications: [
      "Modular Shutter Edges",
      "Wardrobe Carcass Fronts",
      "Study & Office Table Tops",
      "Open Shelf Finishing",
    ],
    showroomTip:
      "Bring your laminate shade code and we will match the exact PVC edge band and Fevicol adhesive.",
  },
  "Furniture Fittings": {
    overview:
      "Precision-engineered architectural hardware built for silent soft-close motion, smooth heavy-load gliding, and multi-bolt door security.",
    optionLabel: "Select Finish / Variant",
    options: ["Nickel Plated", "SS 304 Matte", "Anthracite Grey", "Antique Brass"],
    specs: [
      { label: "Cycle Endurance", value: "50,000+ Open / Close Cycles" },
      { label: "Motion Tech", value: "Hydraulic Soft-Close Dampening" },
      { label: "Build Material", value: "Cold-Rolled Steel / Solid Brass" },
      { label: "Corrosion Test", value: "Salt-Spray Tested Coating" },
      { label: "Installation", value: "3D Concealed Clip-On Adjustment" },
      { label: "Assurance", value: "Authorized Brand Replacement" },
    ],
    applications: [
      "Tandem Kitchen Drawers",
      "Tall Wardrobe Shutters",
      "Main Entrance Security",
      "Sliding Wardrobe Tracks",
    ],
    showroomTip:
      "Share your carpenter's hardware list for complete hinge, channel, and lock sizing assistance.",
  },
  "Curtain Fittings": {
    overview:
      "Heavy-gauge stainless steel rods, designer finials, and wall or ceiling brackets engineered to carry heavy blackout drapes without bending.",
    optionLabel: "Select Rod Finish",
    options: ["SS Glossy", "Antique Brass", "Rose Gold", "Matte Black"],
    specs: [
      { label: "Pipe Grade", value: "Heavy-Gauge SS 304 Stainless" },
      { label: "Rod Diameter", value: "25mm (1 inch) & 32mm Options" },
      { label: "Support Brackets", value: "Heavy Wall & Ceiling Mounts" },
      { label: "Finial Designs", value: "20+ Decorative End Cap Styles" },
      { label: "Surface Coating", value: "Anti-Tarnish PVD & Chrome Finish" },
      { label: "Accessories", value: "Silent Curtain Rings & Stoppers" },
    ],
    applications: [
      "Living Room French Windows",
      "Bedroom Blackout Curtains",
      "Double-Rod Sheer Setups",
      "Bay & Corner Windows",
    ],
    showroomTip:
      "Rods can be cut to your exact window span with matching brackets, rings, and designer finials.",
  },
  "Bath Accessories": {
    overview:
      "Rust-proof solid brass and SS 304 bathroom hardware crafted for humid spaces with concealed wall-mounted installation.",
    optionLabel: "Select Finish",
    options: ["Mirror Chrome", "PVD Gold", "Matte Black", "Brushed Steel"],
    specs: [
      { label: "Core Material", value: "SS 304 Grade / Solid Brass" },
      { label: "Plating Quality", value: "Triple-Layer Mirror Chrome / PVD" },
      { label: "Mounting System", value: "Concealed Heavy-Duty Wall Screws" },
      { label: "Set Configuration", value: "Towel Rod, Ring, Soap & Tumbler" },
      { label: "Moisture Rating", value: "100% Humidity & Rust Resistant" },
      { label: "Care", value: "Water-Spot & Tarnish Resistant" },
    ],
    applications: [
      "Master Bathrooms",
      "Guest Washrooms",
      "Mirror & Vanity Counters",
      "Commercial & Hotel Suites",
    ],
    showroomTip:
      "Available both as coordinated 6-piece bathroom sets and individual wall-mounted pieces.",
  },
};

export default function ProductDetailsModal({ product, onClose, onEnquire }) {
  const [isClosing, setIsClosing] = useState(false);
  const [selectedOption, setSelectedOption] = useState("");
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const details =
    CATEGORY_SPECS[product?.category] || CATEGORY_SPECS["Plywood"];

  useEffect(() => {
    if (product) {
      setIsClosing(false);
      setSelectedOption(details.options[0] || "");
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [product, details.options]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") triggerClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  if (!product) return null;

  const triggerClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 220);
  };

  const handleImageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 10, rotateY: x * 10 });
  };

  const handleImageLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const enquiryLabel = selectedOption
    ? `${product.name} (${product.brand} • ${selectedOption})`
    : `${product.name} (${product.brand})`;

  const whatsappUrl = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SHOP_INFO.name}, please share the latest rate & availability for: ${enquiryLabel}`
  )}`;

  const handleEnquireClick = () => {
    triggerClose();
    setTimeout(() => {
      onEnquire(enquiryLabel);
    }, 230);
  };

  return createPortal(
    <div
      onClick={triggerClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-6 ${
        isClosing ? "modal-backdrop-out" : "modal-backdrop-in"
      } bg-[#0F2919]/55 backdrop-blur-sm`}
    >
      <style>{`
        @keyframes backdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes backdropFadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes modalSpringIn {
          0% {
            opacity: 0;
            transform: translateY(28px) scale(0.93);
          }
          68% {
            opacity: 1;
            transform: translateY(-3px) scale(1.008);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes modalSpringOut {
          from {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
          to {
            opacity: 0;
            transform: translateY(18px) scale(0.95);
          }
        }
        @keyframes detailCascade {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes modalBtnShimmer {
          0% { transform: translateX(-120%) skewX(-20deg); }
          60%, 100% { transform: translateX(240%) skewX(-20deg); }
        }
        .modal-backdrop-in {
          animation: backdropFadeIn 0.25s ease-out forwards;
        }
        .modal-backdrop-out {
          animation: backdropFadeOut 0.22s ease-in forwards;
        }
        .modal-card-in {
          animation: modalSpringIn 0.38s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .modal-card-out {
          animation: modalSpringOut 0.22s ease-in forwards;
        }
        .detail-stagger {
          opacity: 0;
          animation: detailCascade 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .modal-shimmer {
          animation: modalBtnShimmer 3s ease-in-out infinite;
        }
      `}</style>

      {/* Main Modal Container */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative my-auto max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#DCECE0] bg-[#FAFDFB] shadow-[0_32px_80px_-16px_rgba(16,48,29,0.38)] ${
          isClosing ? "modal-card-out" : "modal-card-in"
        }`}
      >
        {/* Top Floating Close Button */}
        <button
          type="button"
          onClick={triggerClose}
          aria-label="Close product details"
          className="group absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-[#DCECE0] bg-white/95 text-[#1A4D2E] shadow-sm backdrop-blur-xs transition-all duration-300 hover:rotate-90 hover:border-[#1A4D2E] hover:bg-[#1A4D2E] hover:text-white"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Two-Column Showcase Layout */}
        <div className="grid lg:grid-cols-12">
          {/* Left Column: Visual Showcase & Assurance Card (5 Cols) */}
          <div className="flex flex-col justify-between bg-gradient-to-b from-[#EBF6EE] to-[#F5FBF7] p-6 sm:p-8 lg:col-span-5">
            <div>
              {/* Top Brand & Stock Badges */}
              <div className="flex flex-wrap items-center gap-2 pr-10 lg:pr-0">
                <span className="rounded-full bg-[#1A4D2E] px-3.5 py-1 text-xs font-bold text-white shadow-2xs">
                  {product.brand}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    product.inStock !== false
                      ? "bg-white text-[#1A4D2E] shadow-2xs"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      product.inStock !== false
                        ? "animate-pulse bg-[#22C55E]"
                        : "bg-amber-500"
                    }`}
                  />
                  {product.inStock !== false ? "In Stock" : "On Order"}
                </span>
              </div>

              {/* 3D Interactive Product Photo Frame */}
              <div
                onMouseMove={handleImageMove}
                onMouseLeave={handleImageLeave}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                }}
                className="group relative mt-5 aspect-[4/3] overflow-hidden rounded-3xl border-4 border-white bg-white shadow-[0_20px_45px_-15px_rgba(26,77,46,0.22)] transition-transform duration-200 ease-out"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A4D2E]/35 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#1A4D2E] shadow-2xs backdrop-blur-xs">
                  Unit: {product.unit}
                </span>
              </div>
            </div>

            {/* Showroom Assurance Box */}
            <div
              style={{ animationDelay: "180ms" }}
              className="detail-stagger mt-6 rounded-2xl border border-[#DCECE0] bg-white/90 p-4 shadow-2xs"
            >
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#D4962A]">
                <svg
                  className="h-4 w-4 text-[#1A4D2E]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
                <span>Authorized Showroom Note</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {details.showroomTip}
              </p>
            </div>
          </div>

          {/* Right Column: Rich Specs, Options & Actions (7 Cols) */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              {/* Header */}
              <div
                style={{ animationDelay: "60ms" }}
                className="detail-stagger pr-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D4962A]">
                  {product.category}
                </p>
                <h2
                  id="modal-product-title"
                  className="mt-1.5 font-serif text-2xl font-extrabold leading-snug text-[#1A4D2E] sm:text-3xl"
                >
                  {product.name}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {details.overview}
                </p>
              </div>

              {/* Interactive Thickness / Finish Selector */}
              <div
                style={{ animationDelay: "130ms" }}
                className="detail-stagger"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A4D2E]">
                    {details.optionLabel}
                  </span>
                  <span className="text-xs font-semibold text-[#D4962A]">
                    Selected: {selectedOption}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {details.options.map((opt) => {
                    const active = selectedOption === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedOption(opt)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all duration-200 ${
                          active
                            ? "scale-105 bg-[#1A4D2E] text-white shadow-xs"
                            : "border border-[#DCECE0] bg-[#F3FAF4] text-[#1A4D2E] hover:border-[#1A4D2E]/50 hover:bg-white"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical Specifications Grid */}
              <div
                style={{ animationDelay: "200ms" }}
                className="detail-stagger"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A4D2E]">
                  Technical Specifications
                </p>
                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {details.specs.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#E5F0E8] bg-white p-3 transition-colors hover:border-[#1A4D2E]/30"
                    >
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs font-bold text-[#1A4D2E]">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Applications */}
              <div
                style={{ animationDelay: "260ms" }}
                className="detail-stagger"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#1A4D2E]">
                  Recommended Applications
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {details.applications.map((app) => (
                    <span
                      key={app}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DCECE0] bg-[#F3FAF4] px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D4962A]" />
                      {app}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Action Buttons */}
            <div
              style={{ animationDelay: "320ms" }}
              className="detail-stagger mt-7 flex flex-col gap-3 border-t border-[#E6F1E9] pt-5 sm:flex-row"
            >
              <button
                type="button"
                onClick={handleEnquireClick}
                className="group relative flex flex-1 items-center justify-center gap-2 overflow-hidden rounded-full bg-[#1A4D2E] px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-[#1A4D2E]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D4962A]"
              >
                <span
                  aria-hidden="true"
                  className="modal-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                <span>Get Rate for {selectedOption}</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CBE0D1] bg-white px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A4D2E] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#22C55E] hover:bg-[#22C55E] hover:text-white"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
