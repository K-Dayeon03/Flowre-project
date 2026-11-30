# Flowre 디자인 시스템 (client)

매장 통합관리 정보시스템에 맞춘 **차분하고 신뢰감 있는 업무용 UI**를 목표로 합니다.
모든 값은 `src/constants/` 의 토큰으로만 참조하며, 화면에서 색상·크기를 하드코딩하지 않습니다.

| 파일 | 역할 |
|------|------|
| `constants/colors.ts` | 컬러 토큰 (브랜드·뉴트럴·시맨틱·서피스·도메인) |
| `constants/typography.ts` | 서체, 크기, 굵기, 자간, `NumberText`(숫자 정렬) |
| `constants/spacing.ts` | 여백(4px 스케일), 라운드, 그림자 |
| `constants/theme.ts` | 기존 import 호환 레이어 (`FontSize`, `Shadow`, `Gradients`) |
| `utils/applyWebTheme.ts` | 웹 실행 시 Pretendard 로드·전역 서체/배경 적용 |

## 1. 핵심 원칙

1. **단일 포인트 컬러** — 브랜드 블루(`Colors.primary`, `#2F5BEA`) 하나만 강조에 씁니다.
   주요 CTA, 선택 상태, 링크에만 사용하고 장식용으로 쓰지 않습니다.
2. **흰 캔버스 + 다크 밴드** — 콘텐츠 영역은 흰색/옅은 회색, 사이드바·로그인 브랜드 패널 같은
   구획은 `Colors.surfaceDark` 로 대비를 줍니다.
3. **그림자 대신 헤어라인** — 카드는 `Colors.border` 테두리로 구분하고, 그림자는 모달·드롭다운처럼
   떠 있는 요소(`Shadow.raised`)에만 씁니다.
4. **캡슐(pill) CTA** — 버튼·필터칩·배지는 `Radius.pill`. 카드는 `Radius.lg(16)` ~ `Radius.card(24)`.
5. **절제된 굵기** — 최대 700, 큰 제목·KPI 수치는 500~600. 800/900 은 쓰지 않습니다.
6. **숫자 정렬** — 금액·수량·KPI 는 `...NumberText`(tabular-nums)를 펼쳐 써서 자릿수를 맞춥니다.
7. **상승/하락 색은 텍스트에만** — `Colors.up` / `Colors.down` 은 수치 텍스트 색으로만 사용합니다.

## 2. 컬러

| 토큰 | 값 | 용도 |
|------|----|------|
| `primary` / `primary600` | `#2F5BEA` / `#2447C4` | CTA 기본 / 눌림 |
| `primary50` | `#EEF2FE` | 선택 배경 |
| `onPrimary` | `#FFFFFF` | primary 위 텍스트 |
| `textPrimary` | `#0E1116` | 제목·본문 강조 |
| `textSecondary` | `#5A606B` | 본문 |
| `textMuted` | `#8A9099` | 보조 텍스트 |
| `border` | `#E3E6EB` | 헤어라인 |
| `background` | `#F6F7F9` | 페이지 배경 |
| `surface` | `#FFFFFF` | 카드 |
| `surfaceStrong` | `#EEF0F3` | 보조 버튼 배경 |
| `surfaceDark` / `surfaceDarkElevated` | `#0E1116` / `#191C22` | 다크 밴드 / 그 위 요소 |
| `onDark` / `onDarkMuted` | `#FFFFFF` / `#8A9099` | 다크 밴드 위 텍스트 |
| `success`(=`up`) / `danger`(=`down`) / `warning` | `#0E9F6E` / `#D92D3A` / `#D99A00` | 상태 |
| `overlay` | `rgba(14,17,22,0.48)` | 모달 딤 |

## 3. 타이포그래피

- 서체: Pretendard → Inter → 시스템 폰트 (네이티브는 시스템 폰트)
- 크기: `xs 12 · sm 13 · md 15 · lg 17 · xl 20 · xxl 26 · hero 34` (`FontSize.*`)

## 4. 여백·라운드

- 여백: `4 · 8 · 12 · 16 · 20 · 24 · 32 · 48` (`Spacing.xs ~ section`)
- 라운드: `xs 4 · sm 8 · md 12 · lg 16 · xl/card 24 · pill 999`

## 5. 사용 예시

```tsx
import { Colors, FontSize, NumberText, Radius, Spacing } from '../../constants/theme';

const styles = StyleSheet.create({
  // 주요 버튼(CTA)
  submitBtn: { backgroundColor: Colors.primary, borderRadius: Radius.pill, paddingVertical: Spacing.md },
  submitBtnText: { color: Colors.onPrimary, fontSize: FontSize.md, fontWeight: '600' },
  // KPI 수치
  kpiValue: { ...NumberText, color: Colors.textPrimary, fontSize: FontSize.xxl, fontWeight: '500' },
});
```
