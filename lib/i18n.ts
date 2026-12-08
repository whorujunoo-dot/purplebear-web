// 두 버전(한국 업체용 /ko, 대만 인플루언서 모집용 /zh-tw)의 공통 문구
export type Locale = "ko" | "zh-tw";

export const dict = {
  ko: {
    base: "/ko",
    lang: "ko",
    brand: "퍼플베어",
    nav: [
      { href: "/ko/about/", label: "회사 소개" },
      { href: "/ko/columns/", label: "칼럼" },
      { href: "/ko/faq/", label: "질문" },
      { href: "/ko/reviews/", label: "후기" },
    ],
    cta: { href: "/ko/contact/", label: "무료 신청하기" },
    switchTo: { href: "/zh-tw/", label: "繁中" },
    menuOpen: "메뉴 열기",
    menuClose: "메뉴 닫기",
    home: "홈",
    footerDesc: "대만 현지 인플루언서와 함께 한국 브랜드를 대만 소비자에게 소개하는 마케팅 에이전시입니다.",
    footerLinks: "바로가기",
    privacy: { href: "/ko/privacy/", label: "개인정보 처리방침" },
    accent: "plum",
  },
  "zh-tw": {
    base: "/zh-tw",
    lang: "zh-Hant-TW",
    brand: "Purple Bear",
    nav: [
      { href: "/zh-tw/about/", label: "關於我們" },
      { href: "/zh-tw/faq/", label: "常見問題" },
      { href: "/zh-tw/reviews/", label: "創作者心得" },
    ],
    cta: { href: "/zh-tw/apply/", label: "立即報名" },
    switchTo: { href: "/ko/", label: "한국어" },
    menuOpen: "開啟選單",
    menuClose: "關閉選單",
    home: "首頁",
    footerDesc: "Purple Bear 連結韓國品牌與台灣創作者，讓更多人認識好用的韓國產品。",
    footerLinks: "網站導覽",
    privacy: { href: "/zh-tw/privacy/", label: "隱私權政策" },
    accent: "sun",
  },
} as const;
