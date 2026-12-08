import type { Metadata, Viewport } from "next";
import { SITE_URL, site, asset } from "@/lib/site";

// 세 개의 최상위 틀(첫 화면, /ko, /zh-tw)이 함께 쓰는 기본 정보입니다.
// 공유 미리보기 이미지(og)는 하위 페이지가 openGraph를 새로 지정해도 사라지지 않도록
// 항상 ogFor()로 만들어 넣습니다.

export type OgLocale = "gate" | "ko" | "zh-tw";

const ogImages: Record<OgLocale, string> = {
  gate: "og.png",
  ko: "og-ko.png",
  "zh-tw": "og-tw.png",
};

export function ogFor(locale: OgLocale, extra: NonNullable<Metadata["openGraph"]> = {}): Metadata["openGraph"] {
  return {
    type: "website",
    siteName: locale === "zh-tw" ? "Purple Bear" : site.name,
    locale: locale === "zh-tw" ? "zh_TW" : "ko_KR",
    images: [{ url: ogImages[locale], width: 1200, height: 630 }],
    ...extra,
  } as Metadata["openGraph"];
}

export const twitterLarge: Metadata["twitter"] = { card: "summary_large_image" };

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: asset("/favicon.ico"), sizes: "48x48" }, { url: asset("/favicon.svg"), type: "image/svg+xml" }],
    apple: asset("/apple-touch-icon.png"),
  },
  manifest: asset("/site.webmanifest"),
  twitter: twitterLarge,
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined,
    // 네이버 서치어드바이저 소유 확인(12/9 등록). 지우면 소유 확인이 풀립니다.
    other: { "naver-site-verification": process.env.NEXT_PUBLIC_NAVER_VERIFICATION || "28ff697d8bcf3ddfd123725c3b560fade3085772" },
  },
};

export const baseViewport: Viewport = { themeColor: "#5E2A6E", width: "device-width", initialScale: 1 };
