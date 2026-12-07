import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileCTA from "@/components/MobileCTA";
import { SITE_URL, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: {
    default: "퍼플베어 코퍼레이션 | 대만 인플루언서 마케팅 에이전시",
    template: "%s | 퍼플베어 코퍼레이션",
  },
  description: site.description,
  keywords: ["대만 인플루언서", "대만 마케팅", "대만 진출", "대만 인플루언서 마케팅", "대만 체험단", "퍼플베어"],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: site.name,
    title: "퍼플베어 코퍼레이션 | 대만 인플루언서 마케팅 에이전시",
    description: site.description,
    images: [{ url: "og.png", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f7f6f3",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: "Purple Bear Corporation",
  url: SITE_URL + "/",
  description: site.description,
  areaServed: ["KR", "TW"],
  knowsAbout: ["대만 인플루언서 마케팅", "대만 시장 진출", "인스타그램 마케팅", "스레드 마케팅"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body className="min-h-screen font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">
          본문으로 건너뛰기
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCTA />
      </body>
    </html>
  );
}
