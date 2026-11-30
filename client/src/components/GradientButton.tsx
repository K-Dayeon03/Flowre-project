import React from 'react';
import { ActivityIndicator, StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, FontSize, Gradients, Radius, Spacing } from '../constants/theme';

interface GradientButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * flowre 기본 액션(CTA) 버튼입니다.
 * 이름은 호환을 위해 유지하지만, 단일 포인트 컬러 원칙에 따라 Gradients.brand 는 단색입니다.
 */
export default function GradientButton({ title, onPress, loading, disabled, style }: GradientButtonProps) {
  const inactive = disabled || loading;
  return (
    <TouchableOpacity
      activeOpacity={0.86}
      onPress={onPress}
      disabled={inactive}
      style={[styles.touchable, inactive && styles.disabled, style]}
    >
      <LinearGradient colors={Gradients.brand} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
        {loading ? <ActivityIndicator color={Colors.onPrimary} /> : <Text style={styles.text}>{title}</Text>}
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchable: {
    // 주요 CTA: 캡슐(pill) 형태, 장식용 그림자 없음
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  disabled: {
    opacity: 0.55,
  },
  gradient: {
    minHeight: 52,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: Colors.onPrimary,
    fontSize: FontSize.md,
    fontWeight: '600',
  },
});
