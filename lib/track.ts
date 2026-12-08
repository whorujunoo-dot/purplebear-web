// 애널리틱스 전환 신호. 태그가 없거나 막혀 있으면 조용히 넘어갑니다.
type Gtag = (...args: unknown[]) => void;

export function trackLead(formType: "brand" | "influencer") {
  const g = (globalThis as { gtag?: Gtag }).gtag;
  if (typeof g !== "function") return;
  g("event", "generate_lead", { form_type: formType });
}
