/** 퍼플베어 자체 로고(곰 얼굴을 단순화한 도형). */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-extrabold tracking-[-0.03em] ${className}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="h-7 w-7 shrink-0">
        <circle cx="8" cy="8" r="5" fill="var(--color-plum)" />
        <circle cx="24" cy="8" r="5" fill="var(--color-plum)" />
        <circle cx="16" cy="18" r="12" fill="var(--color-plum)" />
        <ellipse cx="16" cy="22" rx="5.5" ry="4.2" fill="#fff" />
        <circle cx="16" cy="20.6" r="1.6" fill="var(--color-ink)" />
        <circle cx="11.2" cy="15.5" r="1.4" fill="#fff" />
        <circle cx="20.8" cy="15.5" r="1.4" fill="#fff" />
      </svg>
      <span className="text-[1.05rem]">퍼플베어</span>
    </span>
  );
}
