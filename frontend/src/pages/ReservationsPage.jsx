import { useEffect, useState } from "react";
import SectionCard from "../components/SectionCard";
import { api } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const initialForm = {
  customerName: "",
  phone: "",
  tableNumber: 1,
  guests: 2,
  date: new Date().toISOString().slice(0, 10),
  time: "19:00",
  occasion: "Dining",
  notes: "",
  status: "confirmed",
};

export default function ReservationsPage() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    loadReservations();
  }, []);

  async function loadReservations() {
    const response = await api.get("/reservations");
    setReservations(response.data);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    await api.post("/reservations", form);
    setForm(initialForm);
    loadReservations();
  }

  async function handleStatusChange(id, status) {
    await api.put(`/reservations/${id}`, { status });
    loadReservations();
  }

  if (!["admin", "receptionist"].includes(user?.role)) {
    return <div className="rounded-3xl border border-[#eadfd6] bg-white/85 p-6 text-[#6d584a]">Reservation access is limited to front-desk roles.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
      <SectionCard title="New reservation" subtitle="Capture booking details and assign a table.">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <input className="input-light" placeholder="Customer name" value={form.customerName} onChange={(e) => setForm({ ...form, customerName: e.target.value })} required />
          <input className="input-light" placeholder="Phone number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          <div className="grid gap-4 md:grid-cols-2">
            <input className="input-light" type="number" min="1" placeholder="Table number" value={form.tableNumber} onChange={(e) => setForm({ ...form, tableNumber: Number(e.target.value) })} required />
            <input className="input-light" type="number" min="1" placeholder="Guests" value={form.guests} onChange={(e) => setForm({ ...form, guests: Number(e.target.value) })} required />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <input className="input-light" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
            <input className="input-light" type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} required />
          </div>
          <input className="input-light" placeholder="Occasion" value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} />
          <textarea className="input-light min-h-28" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
          <button type="submit" className="rounded-2xl bg-[#5e4337] px-4 py-3 text-sm font-bold text-white">Create reservation</button>
        </form>
      </SectionCard>

      <SectionCard title="Reservation board" subtitle="Manage confirmation flow and service readiness.">
        <div className="space-y-4">
          {reservations.map((reservation) => (
            <div key={reservation._id} className="rounded-3xl border border-[#efe4db] bg-white/85 p-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xl font-semibold text-[#5e4337]">{reservation.customerName}</p>
                  <p className="mt-1 text-sm text-[#7b6558]">
                    Table {reservation.tableNumber} • {reservation.guests} guests • {reservation.date} {reservation.time}
                  </p>
                  <p className="mt-1 text-sm text-[#b48b73]">{reservation.phone}</p>
                </div>
                <select
                  className="input-light max-w-44"
                  value={reservation.status}
                  onChange={(e) => handleStatusChange(reservation._id, e.target.value)}
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <p className="mt-3 text-sm text-[#7b6558]">{reservation.occasion}</p>
              {reservation.notes ? <p className="mt-2 text-sm text-[#b48b73]">{reservation.notes}</p> : null}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
