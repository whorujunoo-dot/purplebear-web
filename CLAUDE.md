# 작업 규칙

## 번체 중국어 문구 (필수)
이 저장소의 중국어 문구(app/zh-tw, lib/twContent.ts, lib/i18n.ts, components 안 중국어, content 칼럼, 검색 설명 등)를 추가하거나 바꾸면 반드시 `docs/zh-review/README.md` 의 순서를 따른다.
- `node scripts/zh-check.mjs` 오류 0
- 감독관 3명(`.claude/agents/zh-tw-locale-reviewer`, `zh-tw-ai-tone-reviewer`, `zh-tw-brand-reviewer`)을 서로 독립적으로 실행하고 모두 pass
- 보고서를 `docs/zh-review/reports/` 에 남기고 `node scripts/zh-check.mjs --record <보고서>` 로 기록
- 확정되지 않은 조건(팔로워 기준, 반송, 보상, 개인정보 보관 기간, 브랜드에 정보 전달 여부)은 단정하지 않는다
- 원어민 검수 대기 상태를 운영자에게 알린다
