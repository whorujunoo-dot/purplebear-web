import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SITE_URL, site, asset } from "@/lib/site";
import { fontVars } from "@/lib/fonts";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: {
    default: "퍼플베어 코퍼레이션 | 한국 브랜드 × 대만 인플루언서",
    template: "%s | Purple Bear",
  },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, images: [{ url: "og.png", width: 1200, height: 630 }] },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: asset("/favicon.ico"), sizes: "48x48" }, { url: asset("/favicon.svg"), type: "image/svg+xml" }],
    apple: asset("/apple-touch-icon.png"),
  },
  manifest: asset("/site.webmanifest"),
};

export const viewport: Viewport = { themeColor: "#5E2A6E", width: "device-width", initialScale: 1 };

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: ["Purple Bear Corporation", "Purple Bear"],
  url: SITE_URL + "/",
  description: site.description,
  areaServed: ["KR", "TW"],
  knowsAbout: ["대만 인플루언서 마케팅", "대만 시장 진출", "台灣網紅行銷", "韓國品牌體驗"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={fontVars}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
