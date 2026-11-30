import { Platform } from 'react-native';
import { Colors } from './colors';

/**
 * Flowre 여백·라운드·그림자 토큰
 *
 * ─ 디자인 원칙 ─────────────────────────────────────────────
 * - 여백은 4px 배수 스케일만 사용합니다. (4 · 8 · 12 · 16 · 20 · 24 · 32 · 48)
 * - 라운드: 입력/작은 요소 8~12, 일반 카드 16, 대표 카드·패널 24,
 *   주요 버튼(CTA)·필터칩·배지는 pill(완전 둥근 캡슐) 형태입니다.
 * - 그림자: 장식용 그림자는 쓰지 않습니다. 카드는 헤어라인 테두리로 구분하고,
 *   떠 있는 요소(모달·드롭다운)에만 아주 옅은 그림자를 허용합니다.
 * ──────────────────────────────────────────────────────────
 */

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  section: 48, // 섹션 간 큰 간격

  // 호환 별칭
  xxl: 32,
} as const;

export const Radius = {
  xs: 4, // 체크박스, 작은 태그
  sm: 8, // 입력창 내부 요소, 작은 버튼
  md: 12, // 입력창, 리스트 아이템
  lg: 16, // 일반 카드
  xl: 24, // 대표 카드, 패널, 모달 시트
  card: 24, // 카드 전용 별칭(= xl)
  pill: 999, // CTA 버튼, 필터칩, 배지
  full: 999, // 원형(아바타 등) — pill 과 동일 값
} as const;

/** 최소 터치 영역(접근성 가이드 44pt) */
export const MIN_TOUCH_SIZE = 44;

/** 카드: 거의 보이지 않는 그림자. 깊이는 테두리(Colors.border)로 표현합니다. */
const cardShadow =
  Platform.select({
    ios: {
      shadowColor: Colors.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.03,
      shadowRadius: 2,
    },
    android: {
      elevation: 0,
    },
    web: {
      shadowColor: Colors.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.03,
      shadowRadius: 2,
    },
  }) ?? {};

/** 모달·드롭다운처럼 화면 위에 "떠 있는" 요소 전용 그림자 */
const modalShadow =
  Platform.select({
    ios: {
      shadowColor: Colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 24,
    },
    android: {
      elevation: 6,
    },
    web: {
      shadowColor: Colors.shadow,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.1,
      shadowRadius: 24,
    },
  }) ?? {};

export const Shadows = {
  card: cardShadow,
  modal: modalShadow,
  raised: modalShadow,
} as const;
