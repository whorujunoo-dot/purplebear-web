import type { PrivacySection } from "@/lib/privacy";

export default function PrivacyBody({ intro, sections }: { intro: string; sections: PrivacySection[] }) {
  return (
    <div className="max-w-[820px] text-[15px] leading-relaxed text-ink-2 md:text-base">
      <p>{intro}</p>
      {sections.map((s) => (
        <section key={s.h} className="mt-10 border-t-2 border-ink pt-6">
          <h2 className="text-lg font-black text-ink md:text-xl">{s.h}</h2>
          {s.p?.map((t) => <p key={t} className="mt-3">{t}</p>)}
          {s.li && (
            <ul className="mt-3 list-disc space-y-1.5 pl-5">
              {s.li.map((t) => <li key={t}>{t}</li>)}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
