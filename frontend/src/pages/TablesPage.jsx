import { useEffect, useState } from "react";
import SectionCard from "../components/SectionCard";
import { api } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const initialForm = { tableNumber: 9, seats: 4, zone: "Sky Deck", status: "available" };

export default function TablesPage() {
  const { user } = useAuth();
  const [tables, setTables] = useState([]);
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    loadTables();
  }, []);

  async function loadTables() {
    const response = await api.get("/tables");
    setTables(response.data);
  }

  async function createTable(event) {
    event.preventDefault();
    await api.post("/tables", form);
    setForm(initialForm);
    loadTables();
  }

  async function updateTableStatus(id, status) {
    await api.put(`/tables/${id}`, { status });
    loadTables();
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
      <SectionCard title="Floor inventory" subtitle="Admin-owned table master setup.">
        {user?.role === "admin" ? (
          <form className="grid gap-4" onSubmit={createTable}>
            <div className="grid gap-4 md:grid-cols-2">
              <input className="input-light" type="number" min="1" value={form.tableNumber} onChange={(e) => setForm({ ...form, tableNumber: Number(e.target.value) })} />
              <input className="input-light" type="number" min="1" value={form.seats} onChange={(e) => setForm({ ...form, seats: Number(e.target.value) })} />
            </div>
            <input className="input-light" value={form.zone} onChange={(e) => setForm({ ...form, zone: e.target.value })} />
            <select className="input-light" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="available">Available</option>
              <option value="occupied">Occupied</option>
              <option value="reserved">Reserved</option>
              <option value="maintenance">Maintenance</option>
            </select>
            <button type="submit" className="rounded-2xl bg-[#5e4337] px-4 py-3 text-sm font-bold text-white">Create table</button>
          </form>
        ) : (
          <p className="text-sm text-[#7b6558]">Only admins can add tables. Service roles can still view live occupancy below.</p>
        )}
      </SectionCard>

      <SectionCard title="Dining floor status" subtitle="Realtime table availability and manual updates.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {tables.map((table) => (
            <div key={table._id} className="rounded-3xl border border-[#efe4db] bg-white/85 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-[#b48b73]">Table {table.tableNumber}</p>
              <p className="mt-2 text-xl font-semibold text-[#5e4337]">{table.zone}</p>
              <p className="mt-1 text-sm text-[#7b6558]">{table.seats} seats</p>
              <select
                className="input-light mt-4"
                disabled={user?.role !== "admin"}
                value={table.status}
                onChange={(e) => updateTableStatus(table._id, e.target.value)}
              >
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="reserved">Reserved</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
