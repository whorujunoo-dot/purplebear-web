type Step = { no: string; title: string; desc: string };

/** 진행 과정: 세로 선 위에 번호 원, 모든 단계를 같은 또렷함으로 보여 줍니다. */
export default function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative">
      <span className="absolute bottom-6 left-[19px] top-6 w-[2px] bg-ink md:left-[23px]" aria-hidden="true" />
      {steps.map((s) => (
        <li key={s.no} className="relative flex gap-5 pb-10 last:pb-0 md:gap-8 md:pb-12">
          <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-plum text-[14px] font-bold text-white md:h-12 md:w-12">
            {s.no}
          </span>
          <div className="pt-1.5 md:pt-2.5">
            <h3 className="!font-sans text-[20px] font-bold leading-[1.35] !tracking-[-0.02em] md:text-[22px]">{s.title}</h3>
            <p className="mt-2 max-w-md text-[16px] leading-[1.75] text-ink-2">{s.desc}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
