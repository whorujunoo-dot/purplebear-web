"use client";

import { useEffect, useRef } from "react";

/** 칼럼 읽은 위치 막대: 화면 맨 위에 고정, 본문을 읽은 만큼 자두보라로 채워짐 */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = barRef.current;
    const target = document.getElementById(targetId);
    if (!bar || !target) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = target.getBoundingClientRect();
      const start = rect.top + window.scrollY;
      const total = rect.height - window.innerHeight * 0.6;
      const read = window.scrollY - start + window.innerHeight * 0.4;
      const p = total > 0 ? Math.min(1, Math.max(0, read / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
      bar.parentElement?.setAttribute("aria-valuenow", String(Math.round(p * 100)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(target);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div
      className="reading-progress"
      role="progressbar"
      aria-label="읽은 위치"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <div ref={barRef} className="reading-progress__bar" />
    </div>
  );
}
