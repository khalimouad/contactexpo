export function Marquee({ items, label }: { items: readonly string[]; label?: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden">
      {label && <p className="eyebrow mb-6 text-center">{label}</p>}
      <div className="mask-fade-r flex gap-12 [animation:marquee_30s_linear_infinite]">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="shrink-0 select-none font-display text-2xl font-bold uppercase tracking-wider text-ink-300"
          >
            {item}
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
