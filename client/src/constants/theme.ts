import { Colors } from './colors';
import { Radius, Shadows, Spacing } from './spacing';
import { NumberText, Typography } from './typography';

/**
 * 디자인 토큰 호환 레이어
 * 기존 화면이 `constants/theme` 에서 import 하던 이름(FontSize, Shadow, Gradients)을 유지합니다.
 * 실제 값은 colors.ts / typography.ts / spacing.ts 에서 관리합니다.
 */
export { Colors, Radius, Spacing, Typography, NumberText };

export const FontSize = {
  xs: Typography.size.xs,
  sm: Typography.size.sm,
  md: Typography.size.base,
  lg: Typography.size.lg,
  xl: Typography.size.xl,
  xxl: Typography.size['2xl'],
  hero: Typography.size['3xl'],
} as const;

/**
 * 그라데이션 토큰
 * 단일 포인트 컬러 원칙에 따라 브랜드 그라데이션은 "단색"으로 정리했습니다.
 * (LinearGradient 를 쓰는 기존 컴포넌트 호환을 위해 2색 배열 형태는 유지)
 */
export const Gradients = {
  brand: [Colors.primary500, Colors.primary500] as const,
  brandDark: [Colors.surfaceDark, Colors.surfaceDark] as const,
  soft: [Colors.white, Colors.white] as const,
  success: [Colors.success, Colors.success] as const,
};

export const Shadow = Shadows;
