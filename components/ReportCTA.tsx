"use client";

const KAKAO_CHAT_URL = "https://pf.kakao.com/_PykxmX/chat";

// 업종별 대만 현지 반응 보고서 받기 상자. 카카오톡 채널 채팅방의 첫인사 메시지로 보고서 주소를 보낸다.
export default function ReportCTA({ place, className = "" }: { place: string; className?: string }) {
  return (
    <div className={`rounded-3xl border-2 border-ink bg-white p-8 md:p-10 ${className}`}>
      <p className="text-sm font-bold text-plum">업종별 대만 현지 반응 보고서</p>
      <p className="mt-3 text-xl font-black leading-[1.35] tracking-[-0.03em] md:text-2xl">
        우리 업종, 지금 대만에서는 어떤 반응일까요?
      </p>
      <p className="mt-4 leading-[1.8] text-ink-2">
        화장품과 외식·카페 업종의 대만 현지 반응을 원문 캡처와 한국어 번역, 강대표의 해석으로 정리했습니다. 매주 새 반응으로 바꿉니다.
      </p>
      <p className="mt-3 font-bold">카카오톡 채널을 추가하시면 채팅창에서 무료로 받아 보실 수 있습니다.</p>
      <a
        href={KAKAO_CHAT_URL}
        target="_blank"
        rel="noopener"
        onClick={() => {
          const w = window as unknown as { gtag?: (...a: unknown[]) => void };
          w.gtag?.("event", "report_cta_click", { place });
        }}
        className="mt-6 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-[#FEE500] px-6 py-3 font-bold text-ink transition-transform hover:-translate-y-0.5"
      >
        카카오톡으로 보고서 받기 <span aria-hidden>→</span>
      </a>
    </div>
  );
}
