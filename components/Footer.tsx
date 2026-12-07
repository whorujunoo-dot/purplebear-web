import Link from "next/link";
import Logo from "./Logo";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-night pb-28 pt-16 text-white/70 md:pb-16">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo className="text-white" />
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            대만 현지 인플루언서와 함께 한국 브랜드를 대만 소비자에게 소개하는 마케팅 에이전시입니다.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">바로가기</p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/contact/" className="hover:text-white">문의하기</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">채널</p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.instagram && (
              <li><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white">인스타그램</a></li>
            )}
            {site.threads && (
              <li><a href={site.threads} target="_blank" rel="noopener noreferrer" className="hover:text-white">스레드</a></li>
            )}
            <li><Link href="/contact/" className="hover:text-white">문의 양식</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-[1200px] border-t border-white/10 px-5 pt-6 text-xs md:px-8">
        © {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  );
}
