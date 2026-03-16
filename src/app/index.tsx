import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { useAppSelector } from '../store/hooks';
import { selectIsLoggedIn } from '../features/auth/authSelectors';
import { useRouter } from 'expo-router';
import { Typography } from '../components/ui/Typography';
import { useThemeColor } from '../hooks/useThemeColor';

export default function SplashScreen() {
  const router = useRouter();
  const isLoggedIn = useAppSelector(selectIsLoggedIn);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isLoggedIn) {
        router.replace('/(tabs)');
      } else {
        router.replace('/(auth)/login');
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isLoggedIn, router]);

  const themeColors = useThemeColor();

  return (
    <View style={[styles.container, { backgroundColor: themeColors.primary }]}>
      <Typography variant="h1" className="text-white text-center">
        Grand Marketplace
      </Typography>
      <Typography variant="body" className="text-white text-center mt-2">
        v1.0.0
      </Typography>
      <ActivityIndicator size="large" color="#FFFFFF" style={{ marginTop: 32 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
