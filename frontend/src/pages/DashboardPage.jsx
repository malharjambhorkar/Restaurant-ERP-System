import { useEffect, useState } from "react";
import { api, createSocket } from "../services/api";
import StatCard from "../components/StatCard";
import SectionCard from "../components/SectionCard";
import { useAuth } from "../hooks/useAuth";
import { currency, dateTimeLabel } from "../utils/formatters";

export default function DashboardPage() {
  const { token } = useAuth();
  const [data, setData] = useState({ metrics: {}, reservations: [], recentOrders: [], tables: [] });

  useEffect(() => {
    let socket;

    async function loadDashboard() {
      const response = await api.get("/dashboard");
      setData(response.data);
    }

    loadDashboard();

    if (token) {
      socket = createSocket(token);
      ["reservation:changed", "order:changed", "table:changed"].forEach((event) => {
        socket.on(event, loadDashboard);
      });
    }

    return () => socket?.disconnect();
  }, [token]);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Reservations Today" value={data.metrics.totalReservationsToday || 0} />
        <StatCard label="Active Orders" value={data.metrics.activeOrders || 0} accent="forest" />
        <StatCard label="Revenue Today" value={data.metrics.revenueToday || 0} money accent="gold" />
        <StatCard label="Available Tables" value={data.metrics.availableTables || 0} accent="sand" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <SectionCard title="Today's reservations" subtitle="Front-of-house visibility for the current service window.">
          <div className="space-y-3">
            {data.reservations.map((reservation) => (
              <div key={reservation._id} className="rounded-2xl border border-[#efe4db] bg-white/85 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-[#5e4337]">{reservation.customerName}</p>
                    <p className="text-sm text-[#7b6558]">
                      Table {reservation.tableNumber} • {reservation.guests} guests • {reservation.time}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#fff1de] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#b8873f]">
                    {reservation.status}
                  </span>
                </div>
              </div>
            ))}
            {!data.reservations.length ? <p className="text-sm text-[#7b6558]">No reservations scheduled yet.</p> : null}
          </div>
        </SectionCard>

        <SectionCard title="Recent orders" subtitle="Realtime kitchen and service tracking.">
          <div className="space-y-3">
            {data.recentOrders.map((order) => (
              <div key={order._id} className="rounded-2xl border border-[#efe4db] bg-white/85 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-base font-semibold text-[#5e4337]">Table {order.tableId}</p>
                    <p className="text-xs text-[#b48b73]">{dateTimeLabel(order.createdAt)}</p>
                  </div>
                  <span className="rounded-full bg-[#f8eae3] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#8d6d58]">
                    {order.status}
                  </span>
                </div>
                <p className="mt-3 text-sm text-[#7b6558]">
                  {order.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                </p>
                <p className="mt-3 text-sm font-semibold text-[#b8873f]">{currency(order.totalAmount)}</p>
              </div>
            ))}
            {!data.recentOrders.length ? <p className="text-sm text-[#7b6558]">No active orders yet.</p> : null}
          </div>
        </SectionCard>
      </div>

      <SectionCard title="Table occupancy map" subtitle="Status view of the dining floor.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {data.tables.map((table) => (
            <div key={table._id} className="rounded-3xl border border-[#efe4db] bg-white/85 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-[#b48b73]">Table {table.tableNumber}</p>
              <p className="mt-2 text-xl font-semibold text-[#5e4337]">{table.zone}</p>
              <p className="mt-1 text-sm text-[#7b6558]">{table.seats} seats</p>
              <div className="mt-4 inline-flex rounded-full bg-[#f8efe8] px-3 py-1 text-xs uppercase tracking-[0.28em] text-[#8d6d58]">
                {table.status}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
