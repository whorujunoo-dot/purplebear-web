"use client";
import { useEffect, useRef, useState } from "react";

type Step = { no: string; title: string; desc: string };

/** 스크롤에 따라 진행선이 채워지고 현재 단계가 강조되는 진행 과정 */
export default function ProcessSteps({ steps }: { steps: Step[] }) {
  const listRef = useRef<HTMLOListElement>(null);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const update = () => {
      const rect = list.getBoundingClientRect();
      const mid = window.innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - rect.top) / rect.height));
      setProgress(p);
      const items = Array.from(list.children) as HTMLElement[];
      let idx = 0;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < mid) idx = i;
      });
      setActive(idx);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="relative">
      <div className="absolute bottom-2 left-[19px] top-2 w-[2px] bg-line md:left-[23px]" aria-hidden="true">
        <div className="w-full origin-top bg-plum transition-[height] duration-150" style={{ height: `${progress * 100}%` }} />
      </div>
      <ol ref={listRef} className="space-y-10 md:space-y-16">
        {steps.map((s, i) => (
          <li key={s.no} className="relative flex gap-5 md:gap-8">
            <span
              className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 md:h-12 md:w-12 ${
                i <= active ? "bg-plum text-white" : "border border-line bg-paper text-ink-3"
              }`}
            >
              {s.no}
            </span>
            <div className={`pt-1.5 transition-opacity duration-300 md:pt-2.5 ${i <= active ? "opacity-100" : "opacity-45"}`}>
              <h3 className="text-xl font-bold tracking-[-0.02em] md:text-2xl">{s.title}</h3>
              <p className="mt-2 max-w-md leading-relaxed text-ink-2">{s.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
