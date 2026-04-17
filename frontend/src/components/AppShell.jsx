import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useMemo } from "react";
import { useAuth } from "../hooks/useAuth";
import { classNames } from "../utils/formatters";

const navItems = [
  { label: "Dashboard", path: "/dashboard", roles: ["admin", "receptionist", "staff"] },
  { label: "Reservations", path: "/reservations", roles: ["admin", "receptionist"] },
  { label: "Orders", path: "/orders", roles: ["admin", "staff"] },
  { label: "Tables", path: "/tables", roles: ["admin", "receptionist", "staff"] },
  { label: "Billing", path: "/billing", roles: ["admin", "staff"] },
  { label: "Menu", path: "/menu", roles: ["admin", "receptionist", "staff"] },
];

export default function AppShell() {
  const { user, logout } = useAuth();
  const location = useLocation();

  const currentLabel = useMemo(() => {
    return navItems.find((item) => item.path === location.pathname)?.label || "Dashboard";
  }, [location.pathname]);

  return (
    <div className="app-theme min-h-screen text-sand-900">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,221,229,0.75),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(244,214,170,0.55),transparent_20%),linear-gradient(180deg,rgba(255,255,255,0.52),rgba(255,248,243,0.9))]" />
      <div className="relative mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="w-72 border-r border-[#eadfd6] bg-[rgba(255,252,249,0.78)] px-6 py-8 backdrop-blur-xl">
          <div className="rounded-3xl border border-[#eadfd6] bg-white/75 p-6 shadow-[0_20px_50px_rgba(164,137,120,0.14)]">
            <p className="text-xs uppercase tracking-[0.35em] text-[#b48b73]">Restaurant ERP</p>
            <h1 className="mt-3 font-display text-4xl leading-none text-[#5e4337]">The Rooftop Project</h1>
            <p className="mt-3 text-sm text-[#7b6558]">
              Full-stack operations for reservations, kitchen coordination, and revenue visibility.
            </p>
          </div>

          <nav className="mt-8 space-y-2">
            {navItems
              .filter((item) => item.roles.includes(user?.role))
              .map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    classNames(
                      "block rounded-2xl border px-4 py-3 text-sm font-semibold transition",
                      isActive
                        ? "border-[#e5c9b8] bg-[#fff3ea] text-[#6d4e3b] shadow-[0_10px_25px_rgba(201,164,138,0.18)]"
                        : "border-[#efe4db] bg-white/80 text-[#7b6558] hover:border-[#e5d2c4] hover:bg-[#fffaf5]"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
          </nav>

          <div className="mt-8 rounded-3xl border border-[#ebddd3] bg-[linear-gradient(135deg,rgba(255,255,255,0.88),rgba(250,241,236,0.95))] p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-[#b48b73]">Signed in as</p>
            <p className="mt-3 text-lg font-bold text-[#5e4337]">{user?.name}</p>
            <p className="text-sm capitalize text-[#7b6558]">{user?.role}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-4 rounded-xl bg-[#5e4337] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#715344]"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 px-6 py-8 lg:px-10">
          <header className="mb-8 flex flex-wrap items-end justify-between gap-4 rounded-[28px] border border-[#eadfd6] bg-[rgba(255,252,249,0.86)] px-6 py-5 shadow-[0_18px_40px_rgba(164,137,120,0.12)] backdrop-blur-xl">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#b48b73]">Operations Control</p>
              <h2 className="mt-2 font-display text-5xl text-[#5e4337]">{currentLabel}</h2>
            </div>
            <div className="rounded-2xl border border-[#eadfd6] bg-white/85 px-4 py-3 text-right">
              <p className="text-xs uppercase tracking-[0.3em] text-[#b48b73]">Today</p>
              <p className="mt-1 text-sm text-[#6a5344]">
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  );
}
