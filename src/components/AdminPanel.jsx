import { useState } from "react";
import { CATEGORIES, AUTHORIZED_BRANDS, PRODUCTS } from "../data/rsdata";


const TABS = [
  { id: "overview", label: "Overview" },
  { id: "products", label: "Products Catalog" },
  { id: "inquiries", label: "Inquiries" },
];

const DEFAULT_IMG =
  "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80";

export default function AdminPanel({
  products,
  setProducts,
  inquiries,
  setInquiries,
  onBackToSite,
  onLogout,
}) {
  const [activeTab, setActiveTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedBanner, setSavedBanner] = useState("");

  const productCategories = CATEGORIES.filter((c) => c !== "All");

  const [newProduct, setNewProduct] = useState({
    name: "",
    category: productCategories[0] || "Plywood",
    brand: AUTHORIZED_BRANDS[0] || "CenturyPly",
    spec: "",
    unit: "Sheets (8x4 ft)",
    image: DEFAULT_IMG,
    inStock: true,
  });

  const triggerSavedNotice = (msg) => {
    setSavedBanner(msg);
    setTimeout(() => setSavedBanner(""), 2200);
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim()) return;
    setProducts((prev) => [
      {
        id: Date.now(),
        ...newProduct,
        image: newProduct.image.trim() || DEFAULT_IMG,
      },
      ...prev,
    ]);
    setNewProduct({
      name: "",
      category: productCategories[0] || "Plywood",
      brand: AUTHORIZED_BRANDS[0] || "CenturyPly",
      spec: "",
      unit: "Sheets (8x4 ft)",
      image: DEFAULT_IMG,
      inStock: true,
    });
    triggerSavedNotice("Product Added");
  };

  const handleResetDefaults = () => {
    setProducts(PRODUCTS.map((p) => ({ ...p, inStock: true })));
    triggerSavedNotice("Catalog Reset to rsdata.js");
  };

  const toggleProductStock = (id) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, inStock: !(item.inStock !== false) } : item
      )
    );
  };

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleInquiryStatus = (id) => {
    setInquiries((prev) =>
      prev.map((inq) =>
        inq.id === id
          ? { ...inq, status: inq.status === "New" ? "Resolved" : "New" }
          : inq
      )
    );
  };

  const deleteInquiry = (id) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  };

  const unreadCount = inquiries.filter((i) => i.status === "New").length;

  return (
    <div className="flex min-h-screen bg-stone-100 text-stone-900">
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-stone-950/40 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-stone-900 text-stone-200 transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center gap-3 border-b border-stone-800 px-6 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-800 text-white">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 12 12 17 22 12" />
              <polyline points="2 17 12 22 22 17" />
            </svg>
          </div>
          <div>
            <span className="block text-sm font-bold tracking-wider text-white">
              RPH ADMIN
            </span>
            <span className="block text-[10px] uppercase tracking-[0.2em] text-amber-400">
              Management Portal
            </span>
          </div>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                  active
                    ? "bg-amber-800 text-white shadow-xs"
                    : "text-stone-400 hover:bg-stone-800 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                {tab.id === "inquiries" && unreadCount > 0 && (
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-bold text-stone-950">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-stone-800 p-4">
          <button
            type="button"
            onClick={onBackToSite}
            className="w-full rounded-lg border border-stone-700 px-3 py-2 text-xs font-semibold text-stone-200 transition hover:bg-stone-800"
          >
            View Live Website →
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="w-full rounded-lg px-3 py-2 text-xs font-medium text-stone-400 transition hover:bg-stone-800 hover:text-red-400"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-stone-200 bg-white px-4 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-stone-200 p-2 text-stone-700 lg:hidden"
              aria-label="Open Sidebar"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h2 className="text-lg font-bold text-stone-900">
              {TABS.find((t) => t.id === activeTab)?.label}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {savedBanner && (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                {savedBanner}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
              <span className="h-2 w-2 rounded-full bg-emerald-600" />
              rsdata Connected
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 p-4 sm:p-8">
          {/* OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    Total Products
                  </p>
                  <p className="mt-2 text-2xl font-bold text-stone-900">
                    {products.length}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Across {productCategories.length} categories
                  </p>
                </div>

                <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    Authorized Brands
                  </p>
                  <p className="mt-2 text-2xl font-bold text-amber-800">
                    {AUTHORIZED_BRANDS.length}
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    CenturyPly, Hettich, Merino & more
                  </p>
                </div>

                <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-2xs">
                  <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    Customer Inquiries
                  </p>
                  <p className="mt-2 text-2xl font-bold text-stone-900">
                    {inquiries.length}{" "}
                    <span className="text-xs font-medium text-amber-800">
                      ({unreadCount} new)
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-stone-500">
                    Submitted via Contact page
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-stone-200 bg-white p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-stone-800">
                  Quick Actions
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab("products")}
                    className="rounded-lg bg-stone-900 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-amber-900"
                  >
                    + Add Product
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("inquiries")}
                    className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-800 transition hover:bg-stone-50"
                  >
                    Review Inquiries ({unreadCount})
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-stone-600 transition hover:bg-stone-50"
                  >
                    Sync Default rsdata.js
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS CATALOG */}
          {activeTab === "products" && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProduct}
                className="rounded-xl border border-stone-200 bg-white p-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-stone-800">
                    Add New Product
                  </h3>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="text-xs font-semibold text-amber-800 hover:underline"
                  >
                    Reset to Default 11 Items
                  </button>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  <input
                    type="text"
                    required
                    placeholder="Product Name (e.g. Sainik 710 Ply)"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, name: e.target.value })
                    }
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-amber-800 focus:outline-none"
                  />

                  <select
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, category: e.target.value })
                    }
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-amber-800 focus:outline-none"
                  >
                    {productCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>

                  <input
                    type="text"
                    list="brand-options"
                    required
                    placeholder="Brand (e.g. CenturyPly)"
                    value={newProduct.brand}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, brand: e.target.value })
                    }
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-amber-800 focus:outline-none"
                  />
                  <datalist id="brand-options">
                    {AUTHORIZED_BRANDS.map((b) => (
                      <option key={b} value={b} />
                    ))}
                  </datalist>

                  <input
                    type="text"
                    required
                    placeholder="Specifications (e.g. 19mm • IS:710)"
                    value={newProduct.spec}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, spec: e.target.value })
                    }
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-amber-800 focus:outline-none"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Unit (e.g. Sheets (8x4 ft))"
                    value={newProduct.unit}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, unit: e.target.value })
                    }
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-amber-800 focus:outline-none"
                  />

                  <input
                    type="url"
                    placeholder="Image URL (Optional)"
                    value={newProduct.image}
                    onChange={(e) =>
                      setNewProduct({ ...newProduct, image: e.target.value })
                    }
                    className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-amber-800 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 rounded-lg bg-stone-900 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-amber-900"
                >
                  + Add Product
                </button>
              </form>

              <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-stone-200 bg-stone-50 text-xs uppercase text-stone-500">
                      <tr>
                        <th className="px-4 py-3">Product</th>
                        <th className="px-4 py-3">Brand & Category</th>
                        <th className="px-4 py-3">Specs & Unit</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100">
                      {products.map((item) => {
                        const available = item.inStock !== false;
                        return (
                          <tr key={item.id} className="hover:bg-stone-50/70">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-3">
                                <img
                                  src={item.image}
                                  alt={item.name}
                                  className="h-10 w-10 rounded-lg object-cover bg-stone-200 shrink-0"
                                />
                                <span className="font-semibold text-stone-900">
                                  {item.name}
                                </span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className="block font-medium text-amber-900">
                                {item.brand}
                              </span>
                              <span className="text-xs text-stone-500">
                                {item.category}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-xs text-stone-600">
                              <span className="block">{item.spec}</span>
                              <span className="text-stone-400">
                                Unit: {item.unit}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <button
                                type="button"
                                onClick={() => toggleProductStock(item.id)}
                                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                  available
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-stone-100 text-stone-500"
                                }`}
                              >
                                {available ? "In Stock" : "On Order"}
                              </button>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <button
                                type="button"
                                onClick={() => deleteProduct(item.id)}
                                className="text-xs font-medium text-red-600 hover:underline"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="space-y-3">
              {inquiries.length === 0 ? (
                <div className="rounded-xl border border-stone-200 bg-white p-10 text-center text-sm text-stone-500">
                  No inquiries yet. Submissions from the Contact page will appear here.
                </div>
              ) : (
                inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-bold text-stone-900">
                          {inq.name}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            inq.status === "New"
                              ? "bg-amber-100 text-amber-900"
                              : "bg-emerald-50 text-emerald-700"
                          }`}
                        >
                          {inq.status}
                        </span>
                        <span className="text-xs text-stone-400">
                          {inq.date}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-medium text-stone-600">
                        {inq.phone} {inq.email && `• ${inq.email}`}
                      </p>
                      {inq.message && (
                        <p className="mt-2 text-sm text-stone-700">
                          {inq.message}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleInquiryStatus(inq.id)}
                        className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                      >
                        {inq.status === "New" ? "Mark Resolved" : "Reopen"}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteInquiry(inq.id)}
                        className="rounded-lg px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
