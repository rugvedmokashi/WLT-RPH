import { useState, useEffect } from "react";
import { SHOP_INFO } from "../data/rsdata";

const NAV_LINKS = ["Home", "About", "Products", "Services"];

export default function Navbar({ activePage, setActivePage }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSelect = (page) => {
    setActivePage(page);
    setOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#DCECE0] bg-[#F3FAF4]/95 py-2.5 shadow-[0_8px_28px_-8px_rgba(26,77,46,0.1)] backdrop-blur-md"
          : "border-b border-[#E3F0E6] bg-[#EFF8F1]/90 py-4 backdrop-blur-sm"
      }`}
    >
      <style>{`
        @keyframes navBtnShimmer {
          0% { transform: translateX(-130%) skewX(-20deg); }
          60%, 100% { transform: translateX(250%) skewX(-20deg); }
        }
        .nav-shimmer {
          animation: navBtnShimmer 3.4s ease-in-out infinite;
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Clean Circular RPH Emblem (No Leaf) + Serif Brand Identity */}
        <button
          type="button"
          onClick={() => handleSelect("Home")}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E6D5B8] bg-gradient-to-br from-[#FBF2E1] to-[#F3E1BF] shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#D4962A] group-hover:shadow-sm">
            <span className="inset-1 absolute rounded-full border border-[#1A4D2E]/10 transition-colors duration-300 group-hover:border-[#1A4D2E]/25" />
            <span className="font-serif text-sm font-extrabold tracking-tight text-[#1A4D2E]">
              {SHOP_INFO.shortName}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold leading-tight tracking-tight text-[#1A4D2E] transition-colors group-hover:text-[#123821]">
              Ramdev Plywood
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#D4962A]">
              {SHOP_INFO.tagline}
            </span>
          </div>
        </button>

        {/* Center: Navigation Links with Smooth Hover Underline */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activePage === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => handleSelect(item)}
                className={`group relative py-2 text-sm transition-colors duration-200 focus:outline-none ${
                  isActive
                    ? "font-bold text-[#1A4D2E]"
                    : "font-medium text-slate-600 hover:text-[#1A4D2E]"
                }`}
              >
                {item}
                <span
                  className={`absolute bottom-0 left-1/2 h-[3px] -translate-x-1/2 rounded-full bg-[#D4962A] transition-all duration-300 ${
                    isActive
                      ? "w-5 opacity-100"
                      : "w-0 opacity-0 group-hover:w-3 group-hover:opacity-60"
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right: Upgraded Liquid-Sweep Get Quote Pill */}
        <div className="hidden items-center md:flex">
          <button
            type="button"
            onClick={() => handleSelect("Contact")}
            className={`group relative inline-flex items-center gap-2 overflow-hidden rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 active:scale-95 ${
              activePage === "Contact"
                ? "border-[#1A4D2E] bg-[#1A4D2E] text-white shadow-md shadow-[#1A4D2E]/20"
                : "border-[#CBE0D1] bg-white text-[#1A4D2E] shadow-2xs hover:-translate-y-0.5 hover:border-[#1A4D2E] hover:text-white hover:shadow-md"
            }`}
          >
            <span
              aria-hidden="true"
              className="nav-shimmer pointer-events-none absolute inset-y-0 left-0 z-10 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            />
            <span
              aria-hidden="true"
              className={`absolute inset-0 transition-transform duration-300 ease-out ${
                activePage === "Contact"
                  ? "translate-x-0 bg-gradient-to-r from-[#1A4D2E] to-[#133A22]"
                  : "-translate-x-full bg-gradient-to-r from-[#1A4D2E] to-[#D4962A] group-hover:translate-x-0"
              }`}
            />
            <svg
              className="relative z-10 h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
            <span className="relative z-10">Get Quote</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D8E8DC] bg-white text-[#1A4D2E] transition hover:border-[#1A4D2E] md:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="animate-reveal border-t border-[#DCECE0] bg-[#F3FAF4] px-4 pb-5 pt-3 shadow-lg md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleSelect(item)}
                className={`rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition ${
                  activePage === item
                    ? "bg-[#1A4D2E] text-white"
                    : "text-slate-700 hover:bg-white"
                }`}
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleSelect("Contact")}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#1A4D2E] py-3 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#D4962A]"
            >
              <span>Get Quote</span>
              <span>→</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
