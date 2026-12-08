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
