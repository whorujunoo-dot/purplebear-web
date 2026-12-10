import { marked } from "marked";

/**
 * 취소선 금지(운영자 규칙): 본문의 "~"(예: 1만~100만, 20~30대)가 두 개 이상 나오면
 * 마크다운이 그 사이를 취소선으로 바꿉니다. "~"는 항상 글자 그대로 보이게 합니다.
 */
marked.use({
  extensions: [
    {
      name: "literalTilde",
      level: "inline",
      start(src: string) {
        const i = src.indexOf("~");
        return i < 0 ? undefined : i;
      },
      tokenizer(src: string) {
        const m = /^~+/.exec(src);
        if (m) return { type: "text", raw: m[0], text: m[0] };
        return undefined;
      },
    },
  ],
});

export { marked };
