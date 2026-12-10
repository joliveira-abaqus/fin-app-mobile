import { useEffect, useRef } from 'react';
import { AccessibilityInfo, Animated, StyleSheet, Text } from 'react-native';
import { colors } from '../theme/colors';

// Toast simples e multiplataforma (Alert.alert não funciona no web).
export default function Toast({ message, onHide, duration = 2500, bottom = 120 }) {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!message) return undefined;
    AccessibilityInfo.announceForAccessibility(message);
    Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }).start();
    const timer = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }).start(
        () => onHide?.(),
      );
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onHide, opacity]);

  if (!message) return null;

  return (
    <Animated.View
      style={[styles.toast, { opacity, bottom }]}
      pointerEvents="none"
      accessibilityLiveRegion="polite"
    >
      <Text style={styles.text}>{message}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: 24,
    right: 24,
    backgroundColor: colors.navy,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  text: {
    color: colors.white,
    fontSize: 15,
    textAlign: 'center',
  },
});
