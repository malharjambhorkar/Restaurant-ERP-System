import { useState } from "react";
import { Navigate } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const initialForm = {
  name: "",
  email: "",
  password: "",
  role: "staff",
};

export default function AuthPage() {
  const { token, login } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (token) {
    return <Navigate to="/dashboard" replace />;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const payload =
        mode === "login"
          ? { email: form.email, password: form.password }
          : form;
      const response = await api.post(endpoint, payload);
      login(response.data);
    } catch (submitError) {
      setError(submitError.response?.data?.message || "Unable to complete authentication.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 overflow-hidden bg-[#120d0a] lg:grid-cols-[1.25fr_0.75fr]">
      <section className="relative overflow-hidden px-8 py-12 lg:px-16 lg:py-14">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/rooftop-hero.jpg')" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,14,0.08)_0%,rgba(7,10,14,0.12)_22%,rgba(18,13,10,0.58)_56%,rgba(18,13,10,0.94)_100%),linear-gradient(90deg,rgba(18,13,10,0.56)_0%,rgba(18,13,10,0.18)_36%,rgba(18,13,10,0.48)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#120d0a] to-transparent" />

        <div className="relative flex min-h-full flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/15 px-4 py-2 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-gold" />
              <span className="text-[11px] uppercase tracking-[0.34em] text-sand-100">
                Rooftop Dining Experience
              </span>
            </div>

            <div className="mt-12 max-w-3xl">
              <p className="text-sm uppercase tracking-[0.4em] text-sand-200/80">The Rooftop Project</p>
              <h1 className="mt-5 font-display text-6xl leading-[0.92] text-white sm:text-7xl lg:text-[6.2rem]">
                Sunset dining
                <span className="block text-gold">above the city.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-sand-100/90">
                Warm lights, skyline views, signature plates, and a front-desk experience built for a
                premium rooftop restaurant. Welcome guests, manage tables, take orders, and run service
                without losing the atmosphere.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {["Open terrace seating", "Signature dinner service", "Reservations & walk-ins"].map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-sand-50 backdrop-blur-md"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[30px] border border-white/12 bg-black/20 p-6 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.34em] text-sand-300">Tonight's mood</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-sand-300">View</p>
                  <p className="mt-2 text-lg font-semibold text-white">Open-air rooftop</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-sand-300">Cuisine</p>
                  <p className="mt-2 text-lg font-semibold text-white">Modern Indian & Continental</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-sand-300">Ambience</p>
                  <p className="mt-2 text-lg font-semibold text-white">Lantern glow & lounge music</p>
                </div>
              </div>
            </div>

            <div className="rounded-[30px] border border-white/12 bg-[#1b1712]/70 p-6 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.34em] text-gold/80">Guest experience</p>
              <div className="mt-4 space-y-3 text-sm leading-7 text-sand-200">
                <p>Golden hour views with a calm rooftop terrace atmosphere.</p>
                <p>Easy check-ins for reservations, live floor visibility, and smooth dinner service.</p>
                <p>Designed to feel like a premium restaurant brand, not a software dashboard.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-center bg-[#f6efe6] px-6 py-10">
        <form onSubmit={handleSubmit} className="w-full max-w-md rounded-[34px] border border-white/70 bg-white/90 p-8 shadow-panel backdrop-blur-xl">
          <p className="text-sm uppercase tracking-[0.35em] text-sand-500">
            {mode === "login" ? "Sign In" : "Create Account"}
          </p>
          <h2 className="mt-3 font-display text-5xl text-sand-900">
            {mode === "login" ? "Welcome to service" : "Create team access"}
          </h2>
          <p className="mt-3 text-sm leading-6 text-sand-600">
            {mode === "login"
              ? "Log in to manage reservations, floor activity, kitchen orders, and billing."
              : "Create a secure account for admin, reception, or staff operations."}
          </p>

          <div className="mt-8 space-y-4">
            {mode === "register" ? (
              <input
                className="input"
                placeholder="Full name"
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                required
              />
            ) : null}
            <input
              className="input"
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
            />
            <input
              className="input"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
            {mode === "register" ? (
              <select
                className="input"
                value={form.role}
                onChange={(event) => setForm({ ...form, role: event.target.value })}
              >
                <option value="staff">Staff</option>
                <option value="receptionist">Receptionist</option>
                <option value="admin">Admin</option>
              </select>
            ) : null}
          </div>

          {error ? <p className="mt-4 rounded-2xl bg-red-100 px-4 py-3 text-sm text-red-700">{error}</p> : null}

          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full rounded-2xl bg-sand-900 px-4 py-3 text-sm font-semibold text-sand-50 transition hover:bg-[#2e2118] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? "Please wait..." : mode === "login" ? "Enter dashboard" : "Create account"}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="mt-4 w-full text-sm font-semibold text-sand-700"
          >
            {mode === "login" ? "Need a new account? Sign up" : "Already registered? Login"}
          </button>

          <div className="mt-8 rounded-[26px] bg-sand-50 px-5 py-5">
            <p className="text-xs uppercase tracking-[0.3em] text-sand-500">Demo access</p>
            <div className="mt-3 space-y-2 text-sm text-sand-700">
              <p><span className="font-semibold">Admin:</span> admin@rooftop.local / Password@123</p>
              <p><span className="font-semibold">Reception:</span> reception@rooftop.local / Password@123</p>
              <p><span className="font-semibold">Staff:</span> staff@rooftop.local / Password@123</p>
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}
