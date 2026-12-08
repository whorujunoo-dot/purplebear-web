"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/track";

const categories = ["화장품·뷰티", "식품·건강식품", "생활용품", "패션·잡화", "유아·반려동물", "기타"];
const taiwanStatus = ["대만에서 이미 판매 중", "대만 판매 준비 중", "아직 계획 없음"];

type Status = "idle" | "sending" | "done" | "error";

const inputCls =
  "w-full rounded-2xl border-2 border-ink bg-white px-4 py-3.5 text-base outline-none transition-[border-color,box-shadow] placeholder:text-ink-3 focus:border-plum focus:ring-4 focus:ring-plum/15";

function Field({ label, required, children, hint }: { label: string; required?: boolean; children: React.ReactNode; hint?: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-[15px] font-semibold">
        {label} {required ? <span className="text-plum">*</span> : <span className="font-normal text-ink-3">(선택)</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-ink-3">{hint}</span>}
    </label>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [utm, setUtm] = useState("");

  useEffect(() => {
    // 어느 채널(인스타그램·스레드 등)에서 왔는지 기록하기 위해 주소의 utm 값을 함께 보냅니다.
    const q = new URLSearchParams(window.location.search);
    const parts = ["utm_source", "utm_medium", "utm_campaign"].map((k) => q.get(k)).filter(Boolean);
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    setUtm([parts.join("/"), ref].filter(Boolean).join(" | "));
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // 스팸 방지용 숨은 칸
    if (!site.sheetEndpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const body = new URLSearchParams();
    data.forEach((v, k) => body.append(k, String(v)));
    body.append("type", "brand");
    body.append("source", utm);
    body.append("page", window.location.href);
    try {
      // 구글 Apps Script는 다른 주소로 응답을 넘기기 때문에 no-cors로 보냅니다.
      await fetch(site.sheetEndpoint, { method: "POST", mode: "no-cors", body });
      setStatus("done");
      trackLead("brand");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-[2rem] border-2 border-ink bg-plum px-7 py-14 text-white md:px-12 md:py-20" role="status">
        <p className="text-sm font-semibold text-white/70">신청 완료</p>
        <p className="mt-4 font-title text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.35]">
          신청해 주셔서 감사합니다.
          <br />
          확인 후 남겨 주신 연락처로 연락드리겠습니다.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="브랜드·회사명" required>
          <input name="brand" required autoComplete="organization" className={inputCls} placeholder="예) 퍼플코스메틱" />
        </Field>
        <Field label="담당자 이름" required>
          <input name="name" required autoComplete="name" className={inputCls} placeholder="홍길동" />
        </Field>
        <Field label="연락처" required>
          <input name="phone" required type="tel" inputMode="tel" autoComplete="tel" className={inputCls} placeholder="010-0000-0000" />
        </Field>
        <Field label="이메일" required>
          <input name="email" required type="email" autoComplete="email" className={inputCls} placeholder="name@company.com" />
        </Field>
      </div>

      <Field label="제품 분야" required>
        <div className="flex flex-wrap gap-2">
          {categories.map((c, i) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="category" value={c} required={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border-2 border-ink bg-white px-4 py-2.5 text-[15px] font-semibold transition-colors peer-checked:border-plum peer-checked:bg-plum peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-plum/25">
                {c}
              </span>
            </label>
          ))}
        </div>
      </Field>

      <Field label="대만 판매 현황" required>
        <div className="flex flex-wrap gap-2">
          {taiwanStatus.map((c, i) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="taiwan" value={c} required={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border-2 border-ink bg-white px-4 py-2.5 text-[15px] font-semibold transition-colors peer-checked:border-plum peer-checked:bg-plum peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-plum/25">
                {c}
              </span>
            </label>
          ))}
        </div>
      </Field>

      <Field label="제품 또는 스토어 링크" hint="스마트스토어, 자사몰, 인스타그램 등 제품을 볼 수 있는 주소">
        <input name="link" type="text" inputMode="url" className={inputCls} placeholder="예) smartstore.naver.com/브랜드" />
      </Field>

      <Field label="문의 내용">
        <textarea name="message" rows={5} className={`${inputCls} resize-y`} placeholder="체험을 원하는 제품, 궁금한 점 등을 자유롭게 적어 주세요." />
      </Field>

      {/* 스팸 방지: 사람에게는 보이지 않는 칸 */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="rounded-2xl border-2 border-ink bg-paper-2 p-5 text-sm leading-relaxed text-ink-2">
        <p className="font-semibold text-ink">개인정보 수집·이용 안내</p>
        <ul className="mt-2 space-y-1">
          <li>수집 항목: 브랜드·회사명, 담당자 이름, 연락처, 이메일, 문의 내용</li>
          <li>이용 목적: 서비스 상담 및 진행 안내</li>
          <li>보유 기간: 상담 종료 후 1년, 이후 지체 없이 파기</li>
        </ul>
        <p className="mt-2">동의를 거부할 수 있으나, 거부 시 상담 신청이 어렵습니다. 자세한 내용은 <Link href="/ko/privacy/" className="underline underline-offset-4">개인정보 처리방침</Link>을 확인해 주세요.</p>
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-[15px] text-ink">
          <input type="checkbox" name="consent" value="동의" required className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-plum)]" />
          개인정보 수집·이용에 동의합니다. <span className="text-plum">*</span>
        </label>
      </div>

      {status === "error" && (
        <p className="rounded-2xl bg-red-50 p-4 text-[15px] text-red-700" role="alert">
          신청을 보내지 못했습니다. 잠시 후 다시 시도해 주세요.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full border-2 border-ink bg-plum py-4 text-lg font-bold text-white transition-all duration-300 hover:bg-plum-dark disabled:opacity-60 md:w-auto md:px-12"
      >
        {status === "sending" ? "보내는 중…" : "무료로 신청하기"}
      </button>
    </form>
  );
}
