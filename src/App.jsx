import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AdminLogin from "./components/AdminLogin";
import AdminPanel from "./components/AdminPanel";
import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import { PRODUCTS, SHOP_INFO } from "./data/rsdata";

export default function App() {
  const [activePage, setActivePage] = useState("Home");
  const [prefilledProduct, setPrefilledProduct] = useState("");
  const [visible, setVisible] = useState(true);

  const [isAdminView, setIsAdminView] = useState(
    () => window.location.hash === "#admin"
  );
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem("ramdev_admin_auth") === "true"
  );

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("ramdev_products_v2");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0) return parsed;
    }
    return PRODUCTS.map((p) => ({ ...p, inStock: true }));
  });

  const [inquiries, setInquiries] = useState(() => {
    const saved = localStorage.getItem("ramdev_inquiries");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("ramdev_products_v2", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("ramdev_inquiries", JSON.stringify(inquiries));
  }, [inquiries]);

  useEffect(() => {
    const onHashChange = () =>
      setIsAdminView(window.location.hash === "#admin");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigateTo = (page) => {
    if (page !== "Contact") setPrefilledProduct("");
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEnquireProduct = (productLabel) => {
    setPrefilledProduct(productLabel);
    setActivePage("Contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    setVisible(false);
    const timer = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(timer);
  }, [activePage]);

  const closeAdmin = () => {
    window.history.replaceState(null, "", window.location.pathname);
    setIsAdminView(false);
  };

  const handleLogin = () => {
    sessionStorage.setItem("ramdev_admin_auth", "true");
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    sessionStorage.removeItem("ramdev_admin_auth");
    setIsAuthenticated(false);
  };

  const handleAddInquiry = (form) => {
    setInquiries((prev) => [
      {
        id: Date.now(),
        name: form.name,
        phone: form.phone,
        email: form.email,
        message: form.message,
        status: "New",
        date: new Date().toLocaleDateString(),
      },
      ...prev,
    ]);
  };

  if (isAdminView) {
    if (!isAuthenticated) {
      return <AdminLogin onLogin={handleLogin} onBackToSite={closeAdmin} />;
    }
    return (
      <AdminPanel
        products={products}
        setProducts={setProducts}
        inquiries={inquiries}
        setInquiries={setInquiries}
        onBackToSite={closeAdmin}
        onLogout={handleLogout}
      />
    );
  }

  const whatsappLink = `https://wa.me/${SHOP_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${SHOP_INFO.name}, I would like to enquire about plywood & hardware.`
  )}`;

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-gradient-to-br from-[#EDF7F0] via-[#F7FBF7] to-[#E6F3E8] bg-fixed text-slate-900 selection:bg-[#1A4D2E] selection:text-white">
      {/* Global Ambient Glow Orbs (Matches Home Page Atmosphere Everywhere) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 -left-32 z-0 h-[480px] w-[480px] rounded-full bg-[#CBEAD6]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-1/4 -right-28 z-0 h-[440px] w-[440px] rounded-full bg-[#F6E7C6]/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 left-1/3 z-0 h-[420px] w-[420px] rounded-full bg-[#D3EEDC]/50 blur-3xl"
      />

      {/* Global Drifting Leaf Outlines */}
      <svg
        aria-hidden="true"
        className="animate-float-reverse pointer-events-none fixed top-28 left-[52%] z-0 h-14 w-14 text-[#1A4D2E]/10"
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
        className="animate-float-slow pointer-events-none fixed bottom-24 left-[10%] z-0 h-11 w-11 text-[#D4962A]/15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      >
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      </svg>

      <Navbar activePage={activePage} setActivePage={navigateTo} />

      <main
        className={`relative z-10 flex-1 transition-all duration-300 ease-out ${
          visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        {activePage === "Home" && (
          <Home onNavigate={navigateTo} products={products} />
        )}
        {activePage === "About" && <About onNavigate={navigateTo} />}
        {activePage === "Products" && (
          <Products
            products={products}
            onEnquireProduct={handleEnquireProduct}
          />
        )}
        {activePage === "Services" && <Services onNavigate={navigateTo} />}
        {activePage === "Contact" && (
          <Contact
            onSubmitInquiry={handleAddInquiry}
            prefilledSubject={prefilledProduct}
          />
        )}
      </main>

      {/* Floating WhatsApp Quick-Chat Button */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed right-6 bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg shadow-emerald-600/30 transition-transform duration-300 hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#22C55E]/40" />
        <svg
          className="relative h-7 w-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>

      {/* Seamless Translucent Footer */}
      <footer className="relative z-10 border-t border-[#DCECE0]/80 bg-white/50 py-8 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-600 sm:flex-row sm:px-6 lg:px-8">
          <div>
            <p className="font-serif text-sm font-bold text-[#1A4D2E]">
              {SHOP_INFO.name} ({SHOP_INFO.shortName})
            </p>
            <p className="mt-0.5 text-slate-600">
              {SHOP_INFO.address} • {SHOP_INFO.timings}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {["Home", "About", "Products", "Services", "Contact"].map((link) => (
              <button
                key={link}
                type="button"
                onClick={() => navigateTo(link)}
                className="font-semibold transition hover:text-[#1A4D2E]"
              >
                {link}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
