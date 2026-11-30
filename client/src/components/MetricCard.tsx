import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors, FontSize, NumberText, Radius, Shadow, Spacing, Typography } from '../constants/theme';

interface MetricCardProps {
  /** 카드 제목 (예: "오늘 스케줄") */
  label: string;
  /** 주요 수치 */
  value: string | number;
  /** 보조 텍스트 */
  sub?: string;
  /** 상단 강조 라인 및 수치 텍스트 색상 */
  color: string;
  /** 탭 핸들러. 제공 시 TouchableOpacity로 감쌉니다. */
  onPress?: () => void;
}

/**
 * KPI 요약 수치를 표시하는 메트릭 카드입니다. (구분 색은 라벨 앞 점으로만 표시)
 * HomeScreen의 summaryRow에서 사용됩니다.
 */
export default function MetricCard({ label, value, sub, color, onPress }: MetricCardProps) {
  const content = (
    <View style={styles.container}>
      {/* 라벨 앞 작은 점으로 구분 색상만 표시하고, 수치는 잉크색 + 고정폭 숫자로 표시 */}
      <View style={styles.labelRow}>
        <View style={[styles.dot, { backgroundColor: color }]} />
        <Text style={styles.label}>{label}</Text>
      </View>
      <Text style={[styles.value, NumberText]}>{value}</Text>
      {sub != null ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity style={styles.touchWrapper} onPress={onPress} activeOpacity={0.8}>
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  touchWrapper: {
    flex: 1,
    minWidth: 130,
  },
  container: {
    flex: 1,
    minWidth: 130,
    minHeight: 100,
    padding: Spacing.md,
    overflow: 'hidden',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadow.card,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: Radius.full,
  },
  value: {
    fontSize: FontSize.xxl,
    fontWeight: '500',
    color: Colors.textPrimary,
    letterSpacing: Typography.letterSpacing.title,
    marginTop: Spacing.sm,
  },
  label: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sub: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: 1,
  },
});
