// 사이트 전역 설정. 주소는 자체 도메인 purplebearcorp.com (12/8 구매, Cloudflare).
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || "https://purplebearcorp.com") + BASE_PATH;

export const site = {
  name: "퍼플베어 코퍼레이션",
  shortName: "퍼플베어",
  description:
    "대만 현지 인플루언서가 한국 브랜드의 제품을 직접 체험하고 소개합니다. 대만 진출을 준비하는 한국 브랜드를 위한 인플루언서 마케팅 에이전시, 퍼플베어 코퍼레이션.",
  // 구글 시트 연동 주소 (Apps Script 웹앱 URL). docs/google-sheet-setup.md 참고.
  sheetEndpoint:
    process.env.NEXT_PUBLIC_SHEET_ENDPOINT ||
    "https://script.google.com/macros/s/AKfycbwznWXOURjLaFzHN1Y6vqHtL3BGbhQN1wf_mn1ExKlIVAn-Q3q3qOt_ImP_6XIVbVNfjQ/exec",
  // 인스타그램·스레드 계정이 정해지면 채워 주세요. 비어 있으면 화면에 표시되지 않습니다.
  instagram: "",
  threads: "",
};

export const nav = [
  { href: "/about/", label: "회사 소개" },
  { href: "/columns/", label: "칼럼" },
  { href: "/faq/", label: "자주 묻는 질문" },
  { href: "/reviews/", label: "후기" },
];

// 내부 링크/정적 자원 경로에 basePath를 붙입니다(next/link는 자동 처리).
export const asset = (p: string) => `${BASE_PATH}${p}`;
