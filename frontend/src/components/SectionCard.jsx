export default function SectionCard({ title, subtitle, action, children }) {
  return (
    <section className="rounded-[28px] border border-[#eadfd6] bg-[rgba(255,252,249,0.88)] p-6 shadow-[0_18px_45px_rgba(164,137,120,0.12)] backdrop-blur-xl">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-3xl text-[#5e4337]">{title}</h3>
          {subtitle ? <p className="mt-1 text-sm text-[#7b6558]">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
