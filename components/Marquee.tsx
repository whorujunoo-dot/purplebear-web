export default function Marquee({ words }: { words: string[] }) {
  const row = [...words, ...words];
  return (
    <div className="relative overflow-hidden border-y border-line bg-paper py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-10 text-xl font-bold tracking-[-0.02em] text-ink md:text-2xl">
            {w}
            <span className="h-2 w-2 rounded-full bg-plum" />
          </span>
        ))}
      </div>
    </div>
  );
}
