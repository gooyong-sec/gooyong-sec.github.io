# 테마 팔레트 — B(다크 엔지니어) / C(화이트 모던 테크)

원본 시안 파일을 저장소에서 찾지 못해, 오너가 확정한 두 콘셉트(B: 다크 엔지니어, C: 화이트 모던 테크)의
방향성에 맞춰 값을 새로 정의했다. 값은 `quartz.config.ts`의 `theme.colors.lightMode`(C)/`darkMode`(B)
9개 토큰 하나로 귀결되고, 코드 블록·콜아웃·표(`quartz/styles/custom.scss`)와 Mermaid 다이어그램
(`quartz/components/scripts/mermaid.inline.ts`이 런타임에 `--light`/`--dark`/`--secondary`/`--tertiary`를
그대로 읽어 테마를 만든다)이 전부 이 토큰을 상속하므로 별도 지점에서 색을 다시 정의하지 않는다.

## C — 화이트 모던 테크 (lightMode)

흰 배경 + 차분한 블루 강조. 폰트는 기존 설정 그대로(Schibsted Grotesk / Source Sans Pro / IBM Plex Mono)라
이미 모던 산세리프 + 모노스페이스 포인트를 충족한다. "넓은 여백"은 테마별로 레이아웃을 따로 바꾸지 않고
(토글 시 레이아웃이 흔들리는 걸 피하기 위해), 흰 배경 자체가 주는 개방감과 기존 카드/표 패딩으로 충족한다.

| 토큰 | 값 | 용도 |
|---|---|---|
| light | `#ffffff` | 페이지 배경 |
| lightgray | `#e3e7ec` | 구분선·테두리 |
| gray | `#636b7d` | 메타 텍스트(날짜 등) |
| darkgray | `#475065` | 보조 텍스트 |
| dark | `#1b2330` | 본문 텍스트 |
| secondary | `#2457d6` | 링크·강조(블루) |
| tertiary | `#086890` | 보조 강조(그래프 노드 등) |
| highlight | `rgba(36, 87, 214, 0.08)` | 선택/하이라이트 배경 |
| textHighlight | `#bfdbfe99` | 검색어 하이라이트 |
| codeBg (custom.scss) | `#f3f4f6` | 코드 블록 배경 |

## B — 다크 엔지니어 (darkMode)

깊은 다크 배경 + 시안/녹색 계열 강조로 터미널·엔지니어링 분위기를 유지한다.

| 토큰 | 값 | 용도 |
|---|---|---|
| light | `#0b0f14` | 페이지 배경(깊은 다크) |
| lightgray | `#1c2530` | 구분선·테두리 |
| gray | `#7e8fa3` | 메타 텍스트(날짜 등) |
| darkgray | `#aab4c0` | 보조 텍스트 |
| dark | `#e6edf3` | 본문 텍스트 |
| secondary | `#35d0ea` | 링크·강조(시안) |
| tertiary | `#4ade80` | 보조 강조(녹색) |
| highlight | `rgba(53, 208, 234, 0.12)` | 선택/하이라이트 배경 |
| textHighlight | `#4ade8055` | 검색어 하이라이트 |
| codeBg (custom.scss) | `#0f1620` | 코드 블록 배경 |

## WCAG AA 대비 검증 (대표 쌍, 2차 개편 갱신)

Relative luminance 기반 contrast ratio(`(L1+0.05)/(L2+0.05)`). 본문/보조 텍스트 기준 4.5:1 이상을
목표로 했다. 불투명도(opacity)로 색을 흐리는 지점은 실제 렌더링되는 blend 색을 계산했다(배경과
섞인 결과값 기준). 2차 개편에서 사이드바·탐색기(Explorer)·목차(TOC) 링크의 `opacity` 감쇠를 제거하고
`--darkgray`(본문과 동일한 보조 텍스트 토큰)로 바꿔 더 선명하게 만들었다.

| 쌍 | 라이트(C) | 다크(B) | 기준 |
|---|---|---|---|
| 본문(darkgray) / 배경(light) | 8.07 | 9.15 | AA 4.5 이상 |
| 제목(dark) / 배경(light) | 15.79 | 16.27 | AA 4.5 이상 |
| 메타·언어 전환(gray) / 배경 | 5.34 | 5.81 | AA 4.5 이상 |
| 링크(secondary) / 배경 | 6.16 | 10.40 | AA 4.5 이상 |
| 보조 강조(tertiary) / 배경 | 6.19 | 11.03 | AA 4.5 이상 |
| 코드 텍스트(dark) / codeBg | 14.35 | 15.38 | AA 4.5 이상 |
| 탐색기·TOC 링크(darkgray, opacity 제거 후) / 배경 | 8.07 | 9.15 | AA 4.5 이상 |
| 탐색기 활성 링크(secondary) / highlight 칩 배경 | 5.48 | 8.48 | AA 4.5 이상 |
| 보안 이슈 사이드바 링크 / 배경 | 8.72 | 7.56 | AA 4.5 이상 |
| CVE·PoC 사이드바 링크 / 배경 | 5.02 | 11.51 | AA 4.5 이상 |

계산 스크립트는 일회성으로 사용 후 삭제했다(저장소에 포함하지 않음); 값 재검증이 필요하면 WCAG 2.1의
relative luminance 공식으로 동일하게 재계산할 수 있다.

## 상단 바 · 토글 동작 (2차 개편)

- 로고(사이트 제목)·KO/EN 전환·테마 토글을 `quartz/components/TopBar.tsx`로 묶어 뷰포트 상단에
  고정(position: fixed)했다. 데스크톱·모바일 모두 같은 바가 보이며, 토글은 항상 바 오른쪽 끝에 있다.
- `quartz/components/scripts/darkmode.inline.ts`가 `beforeDOMLoaded` 단계에서 실행되어 `<html saved-theme="...">`를
  첫 페인트 전에 설정 — 깜빡임 없음.
- 저장: `localStorage.theme`. 기본값: `prefers-color-scheme` 시스템 설정.
- 접근성: 버튼의 `aria-label`은 `quartz/i18n/locales/ko-KR.ts`의 `themeToggle.darkMode`/`lightMode`
  문자열("B · 다크 엔지니어"/"C · 화이트 모던 테크")을 그대로 쓴다. 2차 개편부터는 버튼에 보이는
  텍스트 라벨을 없애고 해/달 아이콘만 표시한다(아이콘 전용) — 접근성 라벨은 유지, 키보드 포커스는
  `quartz/styles/custom.scss`의 전역 `:focus-visible` 외곽선 규칙을 그대로 상속한다.
