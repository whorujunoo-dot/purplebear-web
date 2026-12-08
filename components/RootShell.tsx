import "@/app/globals.css";
import { SITE_URL, site } from "@/lib/site";
import { fontVars } from "@/lib/fonts";
import Analytics from "@/components/Analytics";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: ["Purple Bear Corporation", "Purple Bear"],
  url: SITE_URL + "/",
  logo: `${SITE_URL}/icon-512.png`,
  description: site.description,
  areaServed: ["KR", "TW"],
  knowsAbout: ["대만 인플루언서 마케팅", "대만 시장 진출", "台灣網紅行銷", "韓國品牌體驗"],
  ...([site.instagram, site.threads].filter(Boolean).length ? { sameAs: [site.instagram, site.threads].filter(Boolean) } : {}),
};

/** 최상위 html 틀. 한국·대만·첫 화면이 각자 다른 언어(lang)로 이 틀을 씁니다. */
export default function RootShell({ lang, children }: { lang: string; children: React.ReactNode }) {
  return (
    <html lang={lang} className={fontVars}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Analytics />
      </head>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}


