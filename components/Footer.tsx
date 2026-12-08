import Link from "next/link";
import Logo from "./Logo";
import { site } from "@/lib/site";
import { dict, type Locale } from "@/lib/i18n";

export default function Footer({ locale }: { locale: Locale }) {
  const t = dict[locale];
  return (
    <footer className="bg-night pb-28 pt-16 text-white/70 md:pb-16">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo variant="horizontal-white" className="h-9 w-auto" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{t.footerDesc}</p>
        </div>
        <div>
          <p className="text-sm font-bold text-white">{t.footerLinks}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {t.nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-white">{n.label}</Link></li>
            ))}
            <li><Link href={t.cta.href} className="hover:text-white">{t.cta.label}</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-bold text-white">KR / TW</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/ko/" className="hover:text-white" lang="ko">한국 브랜드</Link></li>
            <li><Link href="/zh-tw/" className="hover:text-white" lang="zh-Hant-TW">台灣創作者</Link></li>
            {site.instagram && <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a></li>}
            {site.threads && <li><a href={site.threads} target="_blank" rel="noopener noreferrer" className="hover:text-white">Threads</a></li>}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-[1200px] border-t border-white/15 px-5 pt-6 text-xs md:px-8">
        © {new Date().getFullYear()} Purple Bear Corporation · {site.name} ·{" "}
        <Link href={t.privacy.href} className="font-bold text-white/90 underline underline-offset-4 hover:text-white">{t.privacy.label}</Link>
      </div>
    </footer>
  );
}
