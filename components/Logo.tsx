import { asset } from "@/lib/site";

/** 브랜드 로고(사용자 제공 SVG). 보라·어두운 바탕에서는 white를 씁니다. 늘리기·색 바꾸기 금지. */
export default function Logo({ variant = "horizontal", className = "h-8 w-auto" }: { variant?: "horizontal" | "horizontal-white" | "mark-purple" | "mark-white"; className?: string }) {
  const file = variant.startsWith("mark") ? `mark-${variant.split("-")[1]}` : variant === "horizontal-white" ? "logo-horizontal-white" : "logo-horizontal";
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={asset(`/brand/${file}.svg`)} alt="Purple Bear Corporation" className={className} width={variant.startsWith("mark") ? 200 : 701} height={200} />;
}
