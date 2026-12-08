"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { site } from "@/lib/site";
import { trackLead } from "@/lib/track";

const followers = ["1千以下", "1千–1萬", "1萬–5萬", "5萬–10萬", "10萬以上"];
const fields = ["美妝保養", "美食", "居家生活", "時尚穿搭", "親子育兒", "寵物", "其他"];

type Status = "idle" | "sending" | "done" | "error";

const inputCls =
  "w-full rounded-2xl border-2 border-ink bg-white px-4 py-3.5 text-base outline-none transition-[border-color,box-shadow] placeholder:text-ink-3 focus:border-plum focus:ring-4 focus:ring-plum/15";
const chipCls =
  "inline-block rounded-full border-2 border-ink bg-white px-4 py-2.5 text-[15px] font-semibold transition-colors peer-checked:bg-plum peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-plum/25";

function Field({ label, required, children, hint }: { label: string; required?: boolean; children: React.ReactNode; hint?: string }) {
  return (
    <div className="block">
      <span className="mb-2 block text-[15px] font-bold">
        {label} {required ? <span className="text-red">*</span> : <span className="font-normal text-ink-3">（選填）</span>}
      </span>
      {children}
      {hint && <span className="mt-1.5 block text-sm text-ink-3">{hint}</span>}
    </div>
  );
}

export default function InfluencerForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErr, setFieldErr] = useState(false);
  const [utm, setUtm] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const parts = ["utm_source", "utm_medium", "utm_campaign"].map((k) => q.get(k)).filter(Boolean);
    const ref = document.referrer ? new URL(document.referrer).hostname : "";
    setUtm([parts.join("/"), ref].filter(Boolean).join(" | "));
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    const picked = data.getAll("fields").map(String);
    if (picked.length === 0) {
      setFieldErr(true);
      return;
    }
    setFieldErr(false);
    if (!site.sheetEndpoint) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    const body = new URLSearchParams();
    data.forEach((v, k) => {
      if (k !== "fields") body.append(k, String(v));
    });
    body.append("fields", picked.join(", "));
    body.append("type", "influencer");
    body.append("source", utm);
    body.append("page", window.location.href);
    try {
      await fetch(site.sheetEndpoint, { method: "POST", mode: "no-cors", body });
      setStatus("done");
      trackLead("influencer");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-[2rem] border-2 border-ink bg-plum px-7 py-14 text-white md:px-12 md:py-20" role="status">
        <p className="text-sm font-bold text-white/70">報名完成</p>
        <p className="mt-4 font-title text-[clamp(1.6rem,3.4vw,2.5rem)] font-bold leading-[1.35]">
          謝謝你的報名！
          <br />
          配對成功時，我們會用 Email 或 LINE 通知你。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        <Field label="名字或暱稱" required>
          <input name="name" required autoComplete="nickname" className={inputCls} placeholder="例如：小熊" />
        </Field>
        <Field label="Email" required>
          <input name="email" required type="email" autoComplete="email" className={inputCls} placeholder="name@example.com" />
        </Field>
        <Field label="Instagram 帳號" required hint="沒有 Instagram 的話，這一欄請填 Threads 帳號">
          <input name="instagram" required className={inputCls} placeholder="@your_account" />
        </Field>
        <Field label="Threads 帳號">
          <input name="threads" className={inputCls} placeholder="@your_account" />
        </Field>
        <Field label="LINE ID">
          <input name="line" className={inputCls} placeholder="方便聯繫的 LINE ID" />
        </Field>
      </div>

      <Field label="粉絲人數" required>
        <div className="flex flex-wrap gap-2">
          {followers.map((c, i) => (
            <label key={c} className="cursor-pointer">
              <input type="radio" name="followers" value={c} required={i === 0} className="peer sr-only" />
              <span className={chipCls}>{c}</span>
            </label>
          ))}
        </div>
      </Field>

      <Field label="擅長的分享領域（可複選）" required>
        <div className="flex flex-wrap gap-2">
          {fields.map((c) => (
            <label key={c} className="cursor-pointer">
              <input type="checkbox" name="fields" value={c} className="peer sr-only" onChange={() => setFieldErr(false)} />
              <span className={chipCls}>{c}</span>
            </label>
          ))}
        </div>
        {fieldErr && <p className="mt-2 text-sm font-bold text-red" role="alert">請至少選擇一個領域。</p>}
      </Field>

      <Field label="想對我們說的話">
        <textarea name="message" rows={4} className={`${inputCls} resize-y`} placeholder="例如：想體驗的產品類型、過去的合作經驗等" />
      </Field>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="rounded-2xl border-2 border-ink bg-paper-2 p-5 text-sm leading-relaxed text-ink-2">
        <p className="font-bold text-ink">個人資料蒐集說明</p>
        <ul className="mt-2 space-y-1">
          <li>蒐集者：Purple Bear 營運團隊</li>
          <li>蒐集項目：名字或暱稱、Email、社群帳號、LINE ID、粉絲人數、分享領域、留言，以及你從哪個網頁連到報名表（來源網址）</li>
          <li>使用目的：報名審核、與韓國品牌的合作配對，以及合作相關聯繫</li>
          <li>保存期間：合作結束後一年；未進行合作者，自報名日起一年。期滿即刪除（法令另有規定者依其規定），你也可以隨時要求提前刪除</li>
          <li>存放方式：資料存放於 Google 試算表</li>
          <li>利用地區：台灣、韓國，以及服務供應商伺服器所在地（如美國）</li>
          <li>利用對象：Purple Bear 營運團隊。雙方同意進行合作時，僅會向合作的韓國品牌提供必要資訊（例如帳號名稱），並會事先告知你</li>
          <li>你的權利：你可以隨時寄信至 purplebearcorp.kr@gmail.com，要求查詢或閱覽、取得複製本、補充或更正、停止蒐集、處理或利用，或刪除你的資料</li>
        </ul>
        <p className="mt-2">你可以不同意，但將無法完成報名。詳細內容請見<Link href="/zh-tw/privacy/" className="underline underline-offset-4">隱私權政策</Link>。</p>
        <label className="mt-4 flex cursor-pointer items-start gap-3 text-[15px] text-ink">
          <input type="checkbox" name="consent" value="同意" required className="mt-1 h-5 w-5 shrink-0 accent-[var(--color-plum)]" />
          我同意上述個人資料的蒐集、處理及利用。 <span className="text-red">*</span>
        </label>
      </div>

      {status === "error" && (
        <p className="rounded-2xl border-2 border-red bg-paper-2 p-4 text-[15px] font-bold text-red" role="alert">送出失敗，請稍後再試一次。</p>
      )}

      <button type="submit" disabled={status === "sending"} className="w-full rounded-full border-2 border-ink bg-plum py-4 text-lg font-bold text-white transition-all hover:bg-plum-dark disabled:opacity-60 md:w-auto md:px-12">
        {status === "sending" ? "送出中…" : "送出報名"}
      </button>
    </form>
  );
}
