import { useEffect, useMemo, useState } from "react";
import SectionCard from "../components/SectionCard";
import { api } from "../services/api";
import { currency } from "../utils/formatters";

export default function MenuPage() {
  const [menu, setMenu] = useState([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    api.get("/meta/menu").then((response) => setMenu(response.data));
  }, []);

  const categories = useMemo(() => ["All", ...new Set(menu.map((item) => item.category))], [menu]);
  const filtered = menu.filter((item) => {
    const matchesCategory = category === "All" || item.category === category;
    const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <SectionCard title="Menu catalogue" subtitle="Centralized menu data served from the backend.">
      <div className="mb-6 grid gap-4 md:grid-cols-[1fr_220px]">
        <input className="input-light" placeholder="Search item" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className="input-light" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <div key={item.code} className="rounded-3xl border border-[#efe4db] bg-white/85 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-[#b48b73]">{item.category}</p>
            <h3 className="mt-2 text-xl font-semibold text-[#5e4337]">{item.name}</h3>
            <p className="mt-3 text-sm text-[#7b6558]">{item.description}</p>
            <p className="mt-4 text-sm font-bold text-[#b8873f]">{currency(item.price)}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
