import { Platform } from 'react-native';

/**
 * Flowre 타이포그래피 토큰
 *
 * ─ 디자인 원칙 ─────────────────────────────────────────────
 * - 본문 서체: Pretendard(한글) → Inter(영문) → 시스템 폰트 순서로 폴백합니다.
 *   웹에서는 utils/applyWebTheme.ts 가 Pretendard 를 CDN 에서 불러와 전역 적용하고,
 *   iOS/Android 에서는 시스템 폰트(Apple SD Gothic Neo / Noto Sans KR)를 그대로 씁니다.
 * - 숫자: 금액·수량·KPI 같은 수치는 tabular-nums(고정폭 숫자)로 자릿수가 흔들리지 않게
 *   정렬합니다. 표·대시보드에서 숫자 열이 세로로 반듯하게 맞춰집니다. → NumberText 참고
 * - 굵기: 제목도 과하게 굵히지 않습니다. (최대 700, 큰 제목은 600 권장)
 *   "차분하고 신뢰감 있는 정보시스템" 톤을 위해 800/900 은 사용하지 않습니다.
 * ──────────────────────────────────────────────────────────
 */

/** 웹 전용 폰트 스택(applyWebTheme 의 CSS 와 동일). 네이티브에서는 undefined → 시스템 폰트 */
export const WEB_FONT_STACK =
  "Pretendard, 'Pretendard Variable', Inter, -apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', Roboto, sans-serif";

const sans = Platform.select<string | undefined>({ web: WEB_FONT_STACK, default: undefined });

export const Typography = {
  fontFamily: {
    regular: sans,
    medium: sans,
    semibold: sans,
    bold: sans,
  },
  /** 폰트 크기 스케일(px). 기존 화면 호환을 위해 키 이름은 그대로 유지합니다. */
  size: {
    xs: 12, // 캡션, 배지
    sm: 13, // 보조 본문, 표 셀
    base: 15, // 기본 본문
    lg: 17, // 카드 제목
    xl: 20, // 섹션 제목
    '2xl': 26, // 페이지 제목, KPI 수치
    '3xl': 34, // 히어로/디스플레이
  },
  weight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.5,
    loose: 1.7,
  },
  /** 큰 제목일수록 자간을 살짝 좁혀 단단한 인상을 줍니다. */
  letterSpacing: {
    display: -0.6,
    title: -0.3,
    normal: 0,
  },
} as const;

/**
 * 수치(금액·수량·KPI) 텍스트에 펼쳐 쓰는 공통 스타일입니다.
 * 예) <Text style={[styles.value, NumberText]}>{formatted}</Text>
 */
export const NumberText = {
  fontVariant: ['tabular-nums'] as ('tabular-nums')[],
  letterSpacing: Typography.letterSpacing.normal,
};
