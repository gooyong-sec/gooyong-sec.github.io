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

## WCAG AA 대비 검증 (대표 쌍)

Relative luminance 기반 contrast ratio. 본문/보조 텍스트 기준 4.5:1 이상을 목표로 했다.

| 쌍 | 대비비 | 기준 |
|---|---|---|
| C: dark(텍스트) / light(배경) | 15.79 | AA 4.5 이상 |
| C: darkgray(보조텍스트) / light | 8.07 | AA 4.5 이상 |
| C: gray(메타텍스트) / light | 5.34 | AA 4.5 이상 |
| C: secondary(링크) / light | 6.16 | AA 4.5 이상 |
| C: tertiary / light | 6.19 | AA 4.5 이상 |
| C: dark(코드 텍스트) / codeBg | 14.35 | AA 4.5 이상 |
| B: dark(텍스트) / light(배경) | 16.27 | AA 4.5 이상 |
| B: darkgray(보조텍스트) / light | 9.15 | AA 4.5 이상 |
| B: gray(메타텍스트) / light | 5.81 | AA 4.5 이상 |
| B: secondary(링크) / light | 10.40 | AA 4.5 이상 |
| B: tertiary / light | 11.03 | AA 4.5 이상 |
| B: dark(코드 텍스트) / codeBg | 15.38 | AA 4.5 이상 |

계산 스크립트는 일회성으로 사용 후 삭제했다(저장소에 포함하지 않음); 값 재검증이 필요하면 WCAG 2.1의
relative luminance 공식(`(L1+0.05)/(L2+0.05)`)으로 동일하게 재계산할 수 있다.

## 토글 동작 (변경 없음, 기존 Quartz 기능)

- `quartz/components/scripts/darkmode.inline.ts`가 `beforeDOMLoaded` 단계에서 실행되어 `<html saved-theme="...">`를
  첫 페인트 전에 설정 — 깜빡임 없음.
- 저장: `localStorage.theme`. 기본값: `prefers-color-scheme` 시스템 설정.
- 접근성 라벨: `quartz/i18n/locales/ko-KR.ts`의 `themeToggle.darkMode`/`lightMode` 문자열을
  "다크 엔지니어 테마(B)" / "화이트 모던 테크 테마(C)"로 사용하고, 버튼에 보이는 텍스트도
  `quartz/components/Darkmode.tsx`에서 같은 라벨을 노출한다(아이콘 전용이 아님).
