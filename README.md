# 《기적 말고, 밍기적으로》 판매 랜딩 페이지

밍기적약사 전자책 《기적 말고, 밍기적으로》(v1.2.6 — A4 97쪽 · 모바일 234쪽 · 무료 트래커 1쪽)의 한 장짜리 판매 랜딩. 푸터에 판본 `v1.2.6`을 표기합니다.
GitHub Pages: https://angelsanho-cpu.github.io/minggi-ebook/

## 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 랜딩 본문 (메타·OG·JSON-LD 포함, 텍스트 목차 `<details>` 접힘) |
| `privacy.html` | 자체 개인정보처리방침 (시행일 2027-01-02 · 운영 주체 밍기적약사 · 랜딩 푸터·이용 조건 섹션에서 링크) |
| `style.css` | 다크 에메랄드 + 골드 테마, 모바일 390px 우선 반응형 |
| `app.js` | 하단 고정 구매바 (히어로 CTA가 화면을 벗어나면 표시, 가격 박스가 보이면 숨김) |
| `img/*.webp` | 미리보기 이미지 8장 (원본 `reports/2026-12-31-ebook-store-pack/preview/` PNG를 webp q86으로 변환, 비율 유지) |
| `og.png` | SNS 공유 카드 1200×630 (대표 표지 + 제목) |
| `favicon*.png` | 표지의 Rx 배지에서 잘라 만든 파비콘 |

## 구매 버튼 연결

- 메인(리틀리): https://litt.ly/mingmiracleyaksa/sale/2kjA59p
- 서브(스마트스토어): https://smartstore.naver.com/mingmiracleyaksa/products/13957500370 (상품 상태 확인 필요 안내 문구 병기)
- 셋째(크몽): https://kmong.com/gig/738378 (10,000원 + 크몽 결제 수수료 별도)
- 무료 밍기적 점수 테스트: https://angelsanho-cpu.github.io/jaksim301/minggi-test/?ref=ebook_lp
- 무료 1주 챌린지 트래커 PDF: https://angelsanho-cpu.github.io/jaksim301/minggi-test/tracker.pdf

## 문구 원본

`/workspace/documents/ebook/2026-12-store-launch-copy-kit.md` (§3-3 상세 본문, §3-5 FAQ, §4-2 짧은 소개, §2 이미지 배치).
검수 통과 문구를 뼈대로 쓰고, 얼리버드 기한은 **2027년 2월 28일**로 표기했습니다.

## 업데이트할 때

- 가격·기한·재고 문구: `index.html`의 `#price` 섹션, 헤더·구매바의 가격, `og.png` 안의 문구.
- 이미지 교체: `reports/2026-12-31-ebook-store-pack/preview/`의 같은 이름 PNG를 webp(q86)로 변환해 `img/`에 덮어쓰기.
- 수정 후 `main`에 푸시하면 GitHub Pages가 자동 배포합니다.
