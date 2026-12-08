export default function Marquee({ words, tone = "dark" }: { words: string[]; tone?: "dark" | "sun" }) {
  const row = [...words, ...words];
  const cls = tone === "dark" ? "bg-ink text-white" : "bg-sun text-ink";
  return (
    <div className={`relative overflow-hidden border-y-2 border-ink py-4 ${cls}`} aria-hidden="true">
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 text-xl font-black tracking-[-0.02em] md:text-2xl">
            {w}
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
