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

/**
 * 굵게 기호 노출 금지(운영자 규칙): **"따옴표"**로 처럼 굵게 표시가 따옴표·괄호로 끝나고
 * 바로 한글이 붙으면 마크다운 규칙상 굵게로 바뀌지 않고 ** 기호가 글자로 남습니다.
 * 변환이 끝난 뒤 남은 **글자** 를 모두 굵게로 바꿔, 기호가 화면에 보이지 않게 합니다.
 */
marked.use({
  hooks: {
    postprocess(html: string) {
      return html.replace(/\*\*([^*<>\n]+?)\*\*/g, "<strong>$1</strong>");
    },
  },
});

export { marked };
