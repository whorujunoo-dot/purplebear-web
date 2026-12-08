import { Outfit, Gowun_Batang, Noto_Serif_TC, Noto_Sans_KR, Noto_Sans_TC } from "next/font/google";

// 브랜드 서체 (docs/brand/brand-tokens.css 기준). 빌드 때 내려받아 사이트에 함께 올라갑니다.
export const outfit = Outfit({ subsets: ["latin"], weight: ["800"], variable: "--font-logo", display: "swap" });
export const gowun = Gowun_Batang({ weight: ["700"], variable: "--font-title-ko", display: "swap", preload: false });
export const serifTc = Noto_Serif_TC({ weight: ["700", "900"], variable: "--font-title-tc", display: "swap", preload: false });
export const sansKr = Noto_Sans_KR({ weight: ["400", "700"], variable: "--font-body-ko", display: "swap", preload: false });
export const sansTc = Noto_Sans_TC({ weight: ["400", "700"], variable: "--font-body-tc", display: "swap", preload: false });

export const fontVars = [outfit, gowun, serifTc, sansKr, sansTc].map((f) => f.variable).join(" ");
