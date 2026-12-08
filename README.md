# 퍼플베어 코퍼레이션 웹사이트

대만 인플루언서 마케팅 에이전시 퍼플베어의 웹사이트입니다. Next.js(React) + Tailwind CSS, 정적 생성(검색 노출용) 후 GitHub Pages로 배포합니다.

## 자주 하는 수정
| 하고 싶은 일 | 파일 |
| --- | --- |
| 홈·질문 문구 수정 | `lib/content.ts` |
| 칼럼 추가 | `content/columns/새-글-주소.md` (기존 글 형식 복사) |
| 후기 추가 | `lib/reviews.ts` |
| 인스타그램·스레드 주소 | `lib/site.ts` |
| 문의 → 구글 시트 연결 | `docs/google-sheet-setup.md` |
| 중국어 문구 수정(검수 필수) | `docs/zh-review/README.md` |

## 로컬 실행
```bash
npm ci
npm run dev   # http://localhost:3000
```

## 배포
`main` 브랜치에 올리면 GitHub Actions가 자동으로 빌드해 GitHub Pages에 배포합니다.

## 검색·통계 설정 (값만 넣으면 켜짐)

저장소 Settings → Secrets and variables → Actions → **Variables**에 아래 이름으로 값을 넣고 다시 배포하면 적용됩니다. 비어 있으면 아무것도 출력되지 않습니다.

| 이름 | 내용 |
|---|---|
| `GA_ID` | 구글 애널리틱스 측정 ID (`G-`로 시작) |
| `GOOGLE_VERIFICATION` | 구글 서치콘솔 HTML 태그 확인값 (content 값만) |
| `NAVER_VERIFICATION` | 네이버 서치어드바이저 HTML 태그 확인값 (content 값만) |

공유 미리보기 이미지: 첫 화면 `public/og.png`, 한국 `public/og-ko.png`, 대만 `public/og-tw.png` (1200×630). 설정은 `lib/meta.ts`.

최상위 틀이 셋(첫 화면 `app/(main)`, `app/ko`, `app/zh-tw`)이라 페이지 언어 표시가 각각 맞게 나옵니다. 없는 주소의 404는 `app/global-not-found.tsx`가 맡습니다.
