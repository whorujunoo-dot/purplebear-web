/** 이미지 없이 도형으로 만든 '대만 인플루언서 게시물' 예시 화면 */
export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[380px] select-none" aria-hidden="true">
      <div className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgba(91,43,214,0.22),transparent)] blur-2xl" />
      <div className="rotate-[2deg] rounded-[2.2rem] border-2 border-ink bg-white text-ink p-3 shadow-[0_40px_80px_-30px_rgba(23,22,26,0.35)] transition-transform duration-700 hover:rotate-0">
        <div className="flex items-center gap-2.5 px-2 py-2">
          <span className="h-8 w-8 rounded-full bg-[conic-gradient(from_200deg,#5b2bd6,#f59e9e,#fbd38d,#5b2bd6)] p-[2px]">
            <span className="block h-full w-full rounded-full border-2 border-white bg-plum-soft" />
          </span>
          <div className="leading-tight">
            <p className="text-[13px] font-bold">taipei.daily</p>
            <p className="text-[11px] text-ink-3">台北市</p>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[linear-gradient(150deg,#ece6ff_0%,#d9ccff_45%,#f6d6e3_100%)]">
          <div className="absolute left-1/2 top-[18%] h-[52%] w-[34%] -translate-x-1/2 rounded-[1.2rem] bg-white/80 shadow-xl" />
          <div className="absolute left-1/2 top-[13%] h-[8%] w-[20%] -translate-x-1/2 rounded-t-lg bg-plum" />
          <div className="absolute bottom-[22%] left-[18%] h-16 w-16 rounded-full bg-white/60" />
          <div className="absolute bottom-[14%] right-[16%] h-10 w-24 rounded-full bg-white/50" />
          <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-plum">韓國品牌開箱</span>
        </div>
        <div className="px-2 pb-2 pt-3">
          <div className="flex gap-3 text-lg">
            <span>♥</span><span>💬</span><span>↗</span>
          </div>
          <p className="mt-2 text-[13px] leading-snug text-ink-2">
            <b className="text-ink">taipei.daily</b> 最近愛用的韓國保養品，質地很清爽 ✨
          </p>
        </div>
      </div>
      <div className="absolute -left-6 top-[22%] -rotate-6 rounded-2xl border-2 border-white bg-ink px-4 py-3 text-white shadow-xl md:-left-12">
        <p className="text-[11px] text-white/60">한국 브랜드</p>
        <p className="text-sm font-bold">KR → TW</p>
      </div>
      <div className="absolute -right-3 bottom-[18%] rotate-3 rounded-2xl border-2 border-ink bg-sun px-4 py-3 text-ink shadow-xl md:-right-10">
        <p className="text-[11px] text-ink-2">결과 보고서</p>
        <p className="text-sm font-bold">게시물·반응 정리</p>
      </div>
    </div>
  );
}
