import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] ${dark ? "text-plum-soft" : "text-plum"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-plum-soft" : "bg-plum"}`} />
      {children}
    </p>
  );
}

export function PageHero({ eyebrow, title, desc }: { eyebrow: string; title: ReactNode; desc?: ReactNode }) {
  return (
    <section className="pb-12 pt-32 md:pb-20 md:pt-44">
      <Container>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-[clamp(2.25rem,6vw,4.5rem)] font-extrabold leading-[1.12] tracking-[-0.04em]">{title}</h1>
        {desc && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2 md:text-xl">{desc}</p>}
      </Container>
    </section>
  );
}
