/**
 * Flowre 컬러 토큰 (매장 통합관리 정보시스템 테마)
 *
 * ─ 디자인 원칙 ─────────────────────────────────────────────
 * 1. 단일 포인트 컬러: 브랜드 블루(primary) 하나만 "강조"에 사용합니다.
 *    주요 CTA, 선택된 탭, 핵심 링크처럼 사용자가 눌러야 할 곳에만 씁니다.
 * 2. 흰 캔버스 + 다크 밴드: 기본 화면은 흰색/아주 옅은 회색, 사이드바·히어로
 *    같은 "구획"은 다크 서피스(surfaceDark)로 대비를 줍니다.
 * 3. 상승/하락(up/down) 색은 "텍스트 색"으로만 씁니다. 배경을 칠하지 않습니다.
 *    (매출 증감, 재고 증감 등 수치 옆 화살표·퍼센트에만 사용)
 * 4. 그림자 대신 헤어라인(border)과 서피스 단계로 깊이를 표현합니다.
 *
 * 화면에서는 반드시 Colors.* 를 통해서만 색상을 참조합니다. (하드코딩 금지)
 * 아래 "호환 별칭" 영역은 기존 화면 코드가 깨지지 않도록 유지하는 키이며,
 * 모두 새 시맨틱 토큰을 가리키도록 매핑되어 있습니다.
 * ──────────────────────────────────────────────────────────
 */

// ── 원시 팔레트 (직접 쓰지 말고 아래 시맨틱 토큰을 통해 사용) ──
const palette = {
  // Flowre Blue — 브랜드 단일 포인트 컬러
  blue50: '#EEF2FE',
  blue100: '#DCE4FD',
  blue500: '#2F5BEA', // 브랜드 기본
  blue600: '#2447C4', // 눌림(active) 상태
  blue700: '#1B3696',
  blueDisabled: '#A9B6D0',

  // Ink / Neutral — 차분한 쿨 그레이 계열
  ink: '#0E1116', // 제목·본문 강조, 다크 밴드 배경
  inkElevated: '#191C22', // 다크 밴드 위 카드/버튼
  inkLine: '#2A2E36', // 다크 밴드 위 구분선
  slate600: '#5A606B', // 본문
  slate400: '#8A9099', // 보조 텍스트
  slate300: '#B4B9C1', // 비활성 텍스트, 플레이스홀더
  line: '#E3E6EB', // 기본 헤어라인
  lineSoft: '#EEF0F3', // 옅은 구분선, 강한 서피스
  surfaceSoft: '#F6F7F9', // 페이지 배경(옅은 회색 밴드)
  white: '#FFFFFF',

  // Semantic
  green: '#0E9F6E',
  green50: '#E3F5EE',
  green700: '#08704D',
  amber: '#D99A00',
  amber50: '#FDF3D9',
  amber700: '#8F6500',
  red: '#D92D3A',
  red50: '#FCE6E8',
  red700: '#A51D28',
  violet: '#6D5BD0',
} as const;

export const Colors = {
  // ── 브랜드(Primary) ──────────────────────────────
  primary50: palette.blue50, // 선택 배경, 아주 옅은 강조
  primary100: palette.blue100, // 리플/호버
  primary500: palette.blue500, // 기본 CTA
  primary600: palette.blue600, // 눌림 상태
  primary700: palette.blue700, // 진한 링크
  primaryDisabled: palette.blueDisabled, // 비활성 CTA 배경
  onPrimary: palette.white, // primary 배경 위 텍스트/아이콘

  // ── 뉴트럴 ───────────────────────────────────────
  white: palette.white,
  gray50: palette.surfaceSoft,
  gray100: palette.lineSoft,
  gray200: palette.line,
  gray400: palette.slate400,
  gray600: palette.slate600,
  gray800: palette.inkElevated,
  gray900: palette.ink,

  // ── 시맨틱(상태) ─────────────────────────────────
  // success/danger 는 "상승/하락" 의미로도 쓰이며, 수치에서는 텍스트 색으로만 사용합니다.
  success: palette.green,
  success50: palette.green50,
  success700: palette.green700,
  warning: palette.amber,
  warning50: palette.amber50,
  warning700: palette.amber700,
  danger: palette.red,
  danger50: palette.red50,
  danger700: palette.red700,
  info: palette.blue500,
  up: palette.green, // 증가(매출↑ 등) — 텍스트 전용
  down: palette.red, // 감소(매출↓ 등) — 텍스트 전용
  transparent: 'transparent',
  shadow: palette.ink,

  // ── 배경/서피스 단계 ─────────────────────────────
  // canvas(흰색) → background(옅은 회색 밴드) → surfaceStrong(더 진한 회색)
  canvas: palette.white,
  background: palette.surfaceSoft,
  surface: palette.white, // 카드
  surfaceStrong: palette.lineSoft, // 보조 버튼, 입력 비활성 배경
  surfaceDark: palette.ink, // 다크 밴드(사이드바, 히어로)
  surfaceDarkElevated: palette.inkElevated, // 다크 밴드 위 카드/버튼
  onDark: palette.white, // 다크 밴드 위 기본 텍스트
  onDarkMuted: palette.slate400, // 다크 밴드 위 보조 텍스트
  overlay: 'rgba(14, 17, 22, 0.48)', // 모달 딤(배경 가림)

  // ── 호환 별칭 (기존 화면 코드 유지용) ──────────────
  primary: palette.blue500,
  primaryDark: palette.blue600,
  accent: palette.blue500,
  accentLight: palette.blue50,
  surfaceMuted: palette.surfaceSoft,
  border: palette.line,
  borderStrong: palette.slate300,
  textPrimary: palette.ink,
  textSecondary: palette.slate600,
  textMuted: palette.slate400,
  textDisabled: palette.slate300,
  error: palette.red,
  tabBar: palette.white,
  sidebar: palette.ink,
  sidebarMuted: 'rgba(255, 255, 255, 0.06)',
  sidebarText: palette.white,
  sidebarTextMuted: palette.slate400,
  sidebarBorder: palette.inkLine,

  // ── 도메인 색상 ──────────────────────────────────
  // 스케줄 유형: 칩/점 등 작은 면적에만 사용합니다.
  scheduleType: {
    MANNEQUIN: palette.violet,
    HQ_VISIT: palette.amber,
    VM_CHECK: palette.blue500,
    OTHER: palette.slate400,
  },
  // 스케줄 진행 상태 배지
  statusBadge: {
    PENDING: palette.slate400,
    IN_PROGRESS: palette.blue500,
    DONE: palette.green,
  },
} as const;

export type ColorKey = keyof typeof Colors;
