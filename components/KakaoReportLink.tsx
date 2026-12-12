"use client";

export const KAKAO_CHAT_URL = "https://pf.kakao.com/_PykxmX/chat";

function track(name: string, params: Record<string, string>) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void };
  w.gtag?.("event", name, params);
}

/** 카카오톡 채널 채팅방으로 보내 업종별 보고서를 받게 하는 버튼 */
export function KakaoReportLink({ place, className = "", children }: { place: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={KAKAO_CHAT_URL} target="_blank" rel="noopener" onClick={() => track("report_cta_click", { place })} className={className}>
      {children}
    </a>
  );
}

/** 상담 신청 페이지 버튼(클릭 집계용) */
export function ContactLink({ place, className = "", children }: { place: string; className?: string; children: React.ReactNode }) {
  return (
    <a href="/ko/contact/" onClick={() => track("contact_cta_click", { place })} className={className}>
      {children}
    </a>
  );
}
