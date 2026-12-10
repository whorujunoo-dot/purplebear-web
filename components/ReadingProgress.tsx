"use client";

import { useEffect, useRef } from "react";

/** 칼럼 읽은 위치 막대: 메뉴 바로 아래에 고정, 본문을 읽은 만큼 자두보라로 채우고 "지금 ○% 읽었어요"로 알려 줌 */
export default function ReadingProgress({ targetId }: { targetId: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const bar = barRef.current;
    const num = numRef.current;
    const target = document.getElementById(targetId);
    if (!wrap || !bar || !num || !target) return;
    const header = document.querySelector("header");
    let frame = 0;
    let last = -1;
    const update = () => {
      frame = 0;
      const top = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0;
      wrap.style.top = `${top}px`;
      const rect = target.getBoundingClientRect();
      const start = rect.top + window.scrollY;
      const total = rect.height - window.innerHeight * 0.6;
      const read = window.scrollY - start + window.innerHeight * 0.4;
      const p = total > 0 ? Math.min(1, Math.max(0, read / total)) : 1;
      bar.style.transform = `scaleX(${p})`;
      const pct = Math.round(p * 100);
      if (pct !== last) {
        last = pct;
        num.textContent = String(pct);
        wrap.setAttribute("aria-valuenow", String(pct));
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const ro = new ResizeObserver(onScroll);
    ro.observe(target);
    if (header) ro.observe(header);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ro.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [targetId]);

  return (
    <div
      ref={wrapRef}
      className="reading-progress"
      role="progressbar"
      aria-label="읽은 위치"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <div className="reading-progress__track">
        <div ref={barRef} className="reading-progress__bar" />
      </div>
      <p className="reading-progress__label" aria-hidden="true">
        지금 <strong><span ref={numRef}>0</span>%</strong> 읽었어요
      </p>
    </div>
  );
}
