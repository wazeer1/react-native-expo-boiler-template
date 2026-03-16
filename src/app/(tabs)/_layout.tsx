import React from 'react';
import { Tabs } from 'expo-router';
import { View, TouchableOpacity, Dimensions, Platform, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Store, Component, BookOpen, User, Plus } from 'lucide-react-native';
import { Typography } from '../../components/ui/Typography';
import { Palette } from '../../constants/Colors';
import { useThemeColor } from '../../hooks/useThemeColor';

const { width } = Dimensions.get('window');

// --- CONFIGURATION: Uncomment the one you want to use ---
// const ACTIVE_TAB_STYLE = 'VARIANT_A_CLASSIC';
// const ACTIVE_TAB_STYLE = 'VARIANT_B_FAB_CENTER';
// const ACTIVE_TAB_STYLE = 'VARIANT_C_FLOATING_ISLAND';
const ACTIVE_TAB_STYLE = 'VARIANT_D_ANIMATED_INDICATOR';

const getIcon = (routeName: string, color: string, size: number) => {
  switch (routeName) {
    case 'index': return <Store color={color} size={size} />;
    case 'ui-kit': return <Component color={color} size={size} />;
    case 'guide': return <BookOpen color={color} size={size} />;
    case 'profile': return <User color={color} size={size} />;
    default: return <Store color={color} size={size} />;
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// VARIANT A — Classic  (top indicator pill)
// ─────────────────────────────────────────────────────────────────────────────
function ClassicTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = useThemeColor();

  return (
    <View
      style={[
        styles.classicContainer,
        {
          backgroundColor: c.background,
          borderTopColor: c.border,
          paddingBottom: Math.max(insets.bottom, 16),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const color = isFocused ? c.primary : c.tabIconDefault;

        const onPress = () => {
          if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.7}
            style={styles.classicTab}
          >
            {/* Top indicator pill */}
            <View
              style={[
                styles.classicIndicator,
                { backgroundColor: isFocused ? c.primary : 'transparent' },
              ]}
            />
            <View style={styles.classicIconWrap}>
              {getIcon(route.name, color, 24)}
            </View>
            <Typography
              variant="caption"
              style={[
                styles.tabLabel,
                { color, fontWeight: isFocused ? '600' : '400' },
              ]}
            >
              {options.title ?? route.name}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// VARIANT B — FAB Centre  (elevated action button)
// ─────────────────────────────────────────────────────────────────────────────
function FabCenterTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = useThemeColor();

  return (
    <View
      style={[
        styles.fabContainer,
        {
          backgroundColor: c.background,
          borderTopColor: c.border,
          paddingBottom: Math.max(insets.bottom, 16),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const isCenter = index === Math.floor(state.routes.length / 2);
        const color = isFocused ? c.primary : c.tabIconDefault;

        const onPress = () => {
          if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        };

        if (isCenter) {
          return (
            <View key={route.key} style={styles.fabSlot}>
              <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.85}
                style={[
                  styles.fab,
                  {
                    backgroundColor: c.primary,
                    borderColor: c.background,
                    shadowColor: c.primary,
                    shadowOpacity: 0.45,
                    shadowRadius: 12,
                    shadowOffset: { width: 0, height: 6 },
                    elevation: 8,
                  },
                ]}
              >
                <Plus color={c.textOnPrimary} size={26} strokeWidth={2.5} />
              </TouchableOpacity>
            </View>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={0.7}
            style={styles.fabTab}
          >
            <View
              style={[
                styles.fabIconBadge,
                { backgroundColor: isFocused ? c.primaryLight : 'transparent' },
              ]}
            >
              {getIcon(route.name, color, 23)}
            </View>
            <Typography
              variant="caption"
              style={[styles.tabLabel, { color, fontWeight: isFocused ? '600' : '400' }]}
            >
              {options.title ?? route.name}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// VARIANT C — Floating Island  (frosted glass pill)
// ─────────────────────────────────────────────────────────────────────────────
function FloatingIslandTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = useThemeColor();

  const glassBg = c.background === '#FFFFFF'
    ? 'rgba(255,255,255,0.90)'
    : 'rgba(28,28,30,0.90)';

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.islandWrapper,
        { paddingBottom: Math.max(insets.bottom, 16) },
      ]}
    >
      <View
        style={[
          styles.islandPill,
          {
            backgroundColor: glassBg,
            borderColor: c.border,
            shadowColor: '#000',
            shadowOpacity: 0.18,
            shadowRadius: 20,
            shadowOffset: { width: 0, height: 8 },
            elevation: 12,
          },
        ]}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const isFocused = state.index === index;
          const color = isFocused ? c.primary : c.tabIconDefault;

          const onPress = () => {
            if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
            if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
          };

          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              activeOpacity={0.7}
              style={styles.islandTab}
            >
              <View
                style={[
                  styles.islandChip,
                  {
                    backgroundColor: isFocused ? c.primaryLight : 'transparent',
                    borderWidth: isFocused ? 1 : 0,
                    borderColor: isFocused ? `${c.primary}30` : 'transparent',
                  },
                ]}
              >
                {getIcon(route.name, color, 21)}
                {isFocused && (
                  <Typography
                    variant="caption"
                    style={[styles.islandLabel, { color: c.primary }]}
                  >
                    {options.title ?? route.name}
                  </Typography>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// VARIANT D — Animated Liquid Slider  (spring-driven background pill)
// ─────────────────────────────────────────────────────────────────────────────
function AnimatedSliderTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const c = useThemeColor();

  const TAB_WIDTH = width / state.routes.length;
  const PILL_W = 56;
  const PILL_H = 40;

  const translateX = useSharedValue(
    state.index * TAB_WIDTH + (TAB_WIDTH - PILL_W) / 2
  );

  React.useEffect(() => {
    translateX.value = withSpring(
      state.index * TAB_WIDTH + (TAB_WIDTH - PILL_W) / 2,
      { damping: 18, stiffness: 200, mass: 0.7 }
    );
  }, [state.index, TAB_WIDTH]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={[
        styles.sliderContainer,
        {
          backgroundColor: c.background,
          borderTopColor: c.border,
          paddingBottom: Math.max(insets.bottom, 16) + 4,
        },
      ]}
    >
      {/* Animated pill — sits behind all tabs */}
      <Animated.View
        pointerEvents="none"
        style={[
          pillStyle,
          styles.sliderPill,
          {
            width: PILL_W,
            height: PILL_H,
            backgroundColor: c.primaryLight,
            borderColor: `${c.primary}25`,
          },
        ]}
      />

      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const isFocused = state.index === index;
        const color = isFocused ? c.primary : c.tabIconDefault;

        const onPress = () => {
          if (Platform.OS === 'ios') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            activeOpacity={1}
            style={styles.sliderTab}
          >
            <View style={styles.sliderIconWrap}>
              {getIcon(route.name, color, 22)}
            </View>
            <Typography
              variant="caption"
              style={[styles.tabLabel, { color, fontWeight: isFocused ? '600' : '400' }]}
            >
              {options.title ?? route.name}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// StyleSheet
// ─────────────────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  // shared
  tabLabel: {
    fontSize: 10,
    letterSpacing: 0.2,
  },

  // ── Variant A ─────────────────────────────────────────────────────────────
  classicContainer: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
  },
  classicTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 4,
  },
  classicIndicator: {
    width: 32,
    height: 3,
    borderRadius: 2,
    marginBottom: 8,
  },
  classicIconWrap: {
    marginBottom: 4,
  },

  // ── Variant B ─────────────────────────────────────────────────────────────
  fabContainer: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 10,
    alignItems: 'flex-end',
  },
  fabTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 4,
  },
  fabIconBadge: {
    width: 44,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 3,
  },
  fabSlot: {
    flex: 1,
    alignItems: 'center',
    height: 72,
    justifyContent: 'flex-start',
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -22,
  },

  // ── Variant C ─────────────────────────────────────────────────────────────
  islandWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  islandPill: {
    flexDirection: 'row',
    width: width - 32,
    borderRadius: 36,
    borderWidth: StyleSheet.hairlineWidth,
    paddingVertical: 8,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  islandTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  islandChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 24,
  },
  islandLabel: {
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.1,
    marginLeft: 6,
  },

  // ── Variant D ─────────────────────────────────────────────────────────────
  sliderContainer: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: 14,
    position: 'relative',
  },
  sliderPill: {
    position: 'absolute',
    top: 10,
    borderRadius: 14,
    borderWidth: 1,
  },
  sliderTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  sliderIconWrap: {
    marginBottom: 3,
  },
});

// ─────────────────────────────────────────────────────────────────────────────
// Tab Layout Export
// ─────────────────────────────────────────────────────────────────────────────
export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => {
        switch (ACTIVE_TAB_STYLE) {
          case 'VARIANT_A_CLASSIC': return <ClassicTabBar        {...props} />;
          case 'VARIANT_B_FAB_CENTER': return <FabCenterTabBar      {...props} />;
          case 'VARIANT_C_FLOATING_ISLAND': return <FloatingIslandTabBar {...props} />;
          case 'VARIANT_D_ANIMATED_INDICATOR': return <AnimatedSliderTabBar {...props} />;
          default: return <ClassicTabBar        {...props} />;
        }
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Shop' }} />
      <Tabs.Screen name="ui-kit" options={{ title: 'UI Library' }} />
      <Tabs.Screen name="guide" options={{ title: 'Docs' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}