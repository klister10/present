import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, StyleSheet, Pressable, Text as RNText } from 'react-native';
import { Text } from 'react-native-paper';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  withDelay,
  interpolateColor,
  Easing,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';

import { theme } from '../theme';
import {
  requestPermissions,
  setupNotificationCategory,
  scheduleSessionNotifications,
  cancelAllNotifications,
  ACTION_END_SESSION,
} from '../utils/notifications';

const BUTTON_SIZE = 196;

// ─── Pulse ring ──────────────────────────────────────────────────────────────

function PulseRing({ delay, isActive }) {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (isActive) {
      scale.value = withDelay(
        delay,
        withRepeat(
          withTiming(2.9, { duration: 2600, easing: Easing.out(Easing.quad) }),
          -1,
          false
        )
      );
      opacity.value = withDelay(
        delay,
        withRepeat(
          withSequence(
            withTiming(0.55, { duration: 60 }),
            withTiming(0, { duration: 2540, easing: Easing.out(Easing.quad) })
          ),
          -1,
          false
        )
      );
    } else {
      scale.value = withTiming(1, { duration: 500 });
      opacity.value = withTiming(0, { duration: 300 });
    }
  }, [isActive]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.pulseRing,
        { borderColor: theme.colors.active },
        animStyle,
      ]}
    />
  );
}

// ─── Main screen ─────────────────────────────────────────────────────────────

export default function HomeScreen() {
  const [isActive, setIsActive] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  const timerRef = useRef(null);

  // Shared animation values
  const buttonScale = useSharedValue(1);
  const breatheScale = useSharedValue(1);
  const colorProgress = useSharedValue(0);
  const glowOpacity = useSharedValue(0);
  const labelOpacity = useSharedValue(1);

  // ── Setup ────────────────────────────────────────────────────────────────

  useEffect(() => {
    (async () => {
      const granted = await requestPermissions();
      setPermissionsGranted(granted);
      await setupNotificationCategory();
    })();

    // Handle "End session" tap from notification
    const sub = Notifications.addNotificationResponseReceivedListener(res => {
      if (res.actionIdentifier === ACTION_END_SESSION) {
        endSession();
      }
    });

    return () => {
      sub.remove();
      clearTimer();
    };
  }, []);

  // Breathing animation — runs whenever isActive changes
  useEffect(() => {
    if (isActive) {
      breatheScale.value = withRepeat(
        withSequence(
          withTiming(1.045, { duration: 2400, easing: Easing.inOut(Easing.ease) }),
          withTiming(1.0, { duration: 2400, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );
    } else {
      breatheScale.value = withSpring(1, { damping: 10 });
    }
  }, [isActive]);

  // ── Helpers ──────────────────────────────────────────────────────────────

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const formatTime = s => {
    const m = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${m}:${sec}`;
  };

  // ── Session control ───────────────────────────────────────────────────────

  const startSession = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

    // Juicy bounce on press
    buttonScale.value = withSequence(
      withSpring(0.80, { damping: 7, stiffness: 500 }),
      withSpring(1.12, { damping: 5, stiffness: 260 }),
      withSpring(1.0, { damping: 14, stiffness: 200 })
    );

    // Label cross-fade
    labelOpacity.value = withSequence(
      withTiming(0, { duration: 180 }),
      withTiming(1, { duration: 280 })
    );

    // Color + glow bloom
    colorProgress.value = withTiming(1, { duration: 750 });
    glowOpacity.value = withTiming(1, { duration: 750 });

    await scheduleSessionNotifications();

    setIsActive(true);
    setSessionSeconds(0);
    timerRef.current = setInterval(() => setSessionSeconds(s => s + 1), 1000);
  };

  const endSession = useCallback(async () => {
    await cancelAllNotifications();
    clearTimer();

    // Deflate + fade colour out
    buttonScale.value = withSequence(
      withSpring(0.88, { damping: 8, stiffness: 400 }),
      withSpring(1.0, { damping: 12, stiffness: 200 })
    );

    labelOpacity.value = withSequence(
      withTiming(0, { duration: 150 }),
      withTiming(1, { duration: 250 })
    );

    colorProgress.value = withTiming(0, { duration: 650 });
    glowOpacity.value = withTiming(0, { duration: 650 });

    setIsActive(false);
    setSessionSeconds(0);

    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  // ── Press feedback (idle only) ────────────────────────────────────────────

  const handlePressIn = () => {
    if (!isActive) {
      buttonScale.value = withSpring(0.93, { damping: 10, stiffness: 420 });
    }
  };

  const handlePressOut = () => {
    if (!isActive) {
      buttonScale.value = withSpring(1, { damping: 8, stiffness: 220 });
    }
  };

  // ── Animated styles ───────────────────────────────────────────────────────

  const buttonAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value * breatheScale.value }],
    backgroundColor: interpolateColor(
      colorProgress.value,
      [0, 1],
      [theme.colors.idle, theme.colors.active]
    ),
  }));

  const glowAnimStyle = useAnimatedStyle(() => ({
    opacity: glowOpacity.value * 0.32,
    backgroundColor: interpolateColor(
      colorProgress.value,
      [0, 1],
      [theme.colors.idle, theme.colors.active]
    ),
  }));

  const labelAnimStyle = useAnimatedStyle(() => ({
    opacity: labelOpacity.value,
  }));

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="displaySmall" style={styles.title}>Present</Text>
        <Text variant="bodyLarge" style={styles.subtitle}>
          {isActive ? "You're here with them" : 'Be here with them'}
        </Text>
      </View>

      {/* Button area */}
      <View style={styles.centerContainer}>
        {/* Ambient glow */}
        <Animated.View style={[styles.glow, glowAnimStyle]} />

        {/* Sonar rings */}
        {[0, 750, 1500].map((delay, i) => (
          <PulseRing key={i} delay={delay} isActive={isActive} />
        ))}

        {/* Main button */}
        <Pressable
          onPress={isActive ? endSession : startSession}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          accessibilityRole="button"
          accessibilityLabel={isActive ? 'End session' : "I'm with my baby"}
        >
          <Animated.View style={[styles.button, buttonAnimStyle]}>
            <Animated.View style={labelAnimStyle}>
              <RNText style={styles.emoji}>{isActive ? '✓' : '👶'}</RNText>
              <RNText style={styles.buttonLabel}>
                {isActive ? 'End session' : "I'm with\nmy baby"}
              </RNText>
            </Animated.View>
          </Animated.View>
        </Pressable>
      </View>

      {/* Session info or footer hint */}
      {isActive ? (
        <View style={styles.sessionInfo}>
          <RNText style={styles.timer}>{formatTime(sessionSeconds)}</RNText>
          <Text variant="bodySmall" style={styles.sessionSubtext}>
            prompts every 2 min · 30 min session
          </Text>
        </View>
      ) : (
        <View style={styles.footer}>
          {!permissionsGranted && (
            <Text style={styles.permWarning}>
              Allow notifications so prompts can reach you
            </Text>
          )}
          <Text variant="bodySmall" style={styles.footerText}>
            You'll get a nudge every 2 minutes while you're on your phone
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: 36,
    paddingBottom: 12,
    gap: 6,
  },
  title: {
    color: theme.colors.text,
    fontWeight: '700',
    letterSpacing: -1,
  },
  subtitle: {
    color: theme.colors.mutedLight,
  },

  // ── Center ────────────────────────────────────────────────────────────────
  centerContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
    width: BUTTON_SIZE + 100,
    height: BUTTON_SIZE + 100,
    borderRadius: (BUTTON_SIZE + 100) / 2,
  },
  pulseRing: {
    position: 'absolute',
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    borderWidth: 1.5,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 14,
  },
  emoji: {
    fontSize: 42,
    textAlign: 'center',
    marginBottom: 8,
  },
  buttonLabel: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
    textAlign: 'center',
    letterSpacing: 0.2,
    lineHeight: 22,
  },

  // ── Session info ──────────────────────────────────────────────────────────
  sessionInfo: {
    alignItems: 'center',
    paddingBottom: 52,
    gap: 6,
  },
  timer: {
    color: theme.colors.text,
    fontSize: 58,
    fontWeight: '200',
    letterSpacing: -2,
    fontVariant: ['tabular-nums'],
  },
  sessionSubtext: {
    color: theme.colors.muted,
  },

  // ── Footer ────────────────────────────────────────────────────────────────
  footer: {
    alignItems: 'center',
    paddingBottom: 52,
    paddingHorizontal: 40,
    gap: 10,
  },
  footerText: {
    color: theme.colors.muted,
    textAlign: 'center',
    lineHeight: 20,
  },
  permWarning: {
    color: '#F87171',
    fontSize: 13,
    textAlign: 'center',
  },
});
