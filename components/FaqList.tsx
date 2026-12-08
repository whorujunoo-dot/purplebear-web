type Faq = { q: string; a: string };

/** details 요소를 써서 자바스크립트 없이도 열리고, 검색엔진도 답변을 읽을 수 있습니다. */
export default function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="divide-y-2 divide-ink border-y-2 border-ink">
      {items.map((f) => (
        <details key={f.q} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] font-bold tracking-[-0.02em] md:text-[19px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="relative h-4 w-4 shrink-0" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-[3px] w-4 -translate-y-1/2 bg-ink" />
              <span className="absolute left-1/2 top-0 h-4 w-[3px] -translate-x-1/2 bg-ink transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 pr-10 leading-relaxed text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
