import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-5 md:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-[13px] font-black tracking-[0.06em] ${dark ? "text-white" : "text-ink"}`}>
      <span aria-hidden className={dark ? "" : "text-red"}>✦</span>
      {children}
    </p>
  );
}

export function H2({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-[clamp(2rem,5vw,3.6rem)] font-black leading-[1.08] tracking-[-0.05em] ${className}`}>{children}</h2>;
}

export function PageHero({ eyebrow, title, desc, tone = "plum" }: { eyebrow: string; title: ReactNode; desc?: ReactNode; tone?: "plum" | "sun" }) {
  const bg = tone === "plum" ? "bg-plum text-white" : "bg-sun text-ink";
  return (
    <section className={`border-b-2 border-ink ${bg}`}>
      <Container className="pb-12 pt-14 md:pb-16 md:pt-20">
        <Eyebrow dark={tone === "plum"}>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-[clamp(2.5rem,7vw,5.5rem)] font-black leading-[1.02] tracking-[-0.055em]">{title}</h1>
        {desc && <p className={`mt-6 max-w-2xl text-lg leading-relaxed md:text-xl ${tone === "plum" ? "text-white/80" : "text-ink-2"}`}>{desc}</p>}
      </Container>
    </section>
  );
}
