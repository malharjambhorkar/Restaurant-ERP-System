import { currency, classNames } from "../utils/formatters";

const accentMap = {
  gold: "bg-[#d7b05d]",
  forest: "bg-[#d4b59d]",
  ember: "bg-[#e7c7bf]",
  sand: "bg-[#d8b89a]",
};

export default function StatCard({ label, value, accent = "gold", money = false }) {
  return (
    <div className="rounded-[28px] border border-[#eadfd6] bg-[rgba(255,252,249,0.9)] p-6 shadow-[0_18px_45px_rgba(164,137,120,0.12)] backdrop-blur-xl">
      <div className={classNames("h-2 w-16 rounded-full", accentMap[accent] || accentMap.gold)} />
      <p className="mt-5 text-sm uppercase tracking-[0.28em] text-[#b48b73]">{label}</p>
      <p className="mt-3 font-display text-4xl text-[#5e4337]">{money ? currency(value) : value}</p>
    </div>
  );
}
