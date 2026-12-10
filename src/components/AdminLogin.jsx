import { useState } from "react";

export default function AdminLogin({ onLogin, onBackToSite }) {
  const [email, setEmail] = useState("admin@ramdevplywood.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim() === "admin@ramdevplywood.com" && password === "admin123") {
      setError("");
      onLogin();
    } else {
      setError("Invalid credentials. Use the default admin credentials below.");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-100 px-4 py-12 text-stone-900">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-sm">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-stone-900 text-amber-400 shadow-sm">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 12 12 17 22 12" />
              <polyline points="2 17 12 22 22 17" />
            </svg>
          </div>
          <h1 className="mt-4 text-xl font-bold tracking-wide text-stone-900">
            RAMDEV ADMIN
          </h1>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-stone-500">
            Management Portal
          </p>
        </div>

        {error && (
          <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 transition focus:border-amber-800 focus:bg-white focus:outline-none"
              placeholder="admin@ramdevplywood.com"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm text-stone-900 transition focus:border-amber-800 focus:bg-white focus:outline-none"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-stone-900 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-amber-900 active:scale-[0.99]"
          >
            Sign In to Dashboard
          </button>
        </form>

        <div className="mt-6 border-t border-stone-100 pt-4 text-center">
          <p className="text-[11px] text-stone-400">
            Demo Login:{" "}
            <span className="font-medium text-stone-600">
              admin@ramdevplywood.com
            </span>{" "}
            / <span className="font-medium text-stone-600">admin123</span>
          </p>
          <button
            type="button"
            onClick={onBackToSite}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950"
          >
            <span>← Back to Public Website</span>
          </button>
        </div>
      </div>
    </div>
  );
}
