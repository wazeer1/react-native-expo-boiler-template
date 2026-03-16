import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Typography } from '../../components/ui/Typography';
import { Card } from '../../components/ui/Card';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Spacing as LayoutSpacing } from '../../constants/Spacing';

export default function GuideScreen() {
  const themeColors = useThemeColor();

  return (
    <ScrollView style={[styles.container, { backgroundColor: themeColors.background }]} contentContainerStyle={styles.content}>
      <Typography variant="h1" className="mb-4">Developer Guide</Typography>
      
      <Card style={styles.section}>
        <Typography variant="h3" style={styles.sectionTitle}>1. Architecture</Typography>
        <Typography variant="body" color="muted" className="mb-2">
          This project strictly follows the "Feature-First" pattern.
        </Typography>
        <Typography variant="body" color="muted">
          - <Typography variant="body" weight="bold">src/features/</Typography>: Contains distinct domain logic slices (e.g., Auth, Cart). Each folder has its own React components, Redux slices, and selectors.
        </Typography>
        <Typography variant="body" color="muted" className="mt-1">
          - <Typography variant="body" weight="bold">src/components/</Typography>: Strictly for dumb, reusable UI elements built mostly with standard React Native and styling.
        </Typography>
        <Typography variant="body" color="muted" className="mt-1">
          - <Typography variant="body" weight="bold">src/api/</Typography>: Centralizes the RTK Query configuration (`baseApi.ts`) and injected endpoints.
        </Typography>
      </Card>

      <Card style={styles.section}>
        <Typography variant="h3" style={styles.sectionTitle}>2. State Management Strategy</Typography>
        <Typography variant="body" color="muted" className="mb-2">
          <Typography variant="body" weight="bold">Server State:</Typography> 95% of server interactions (fetching, caching, mutations) MUST be handled by RTK Query. Do not write manual thunks for standard API calls.
        </Typography>
        <Typography variant="body" color="muted">
          <Typography variant="body" weight="bold">Client State:</Typography> Handled by Redux Toolkit slices (e.g., `authSlice`, `themeSlice`). State persistence is powered by `redux-persist` backed by `@react-native-async-storage/async-storage`.
        </Typography>
      </Card>

      <Card style={styles.section}>
        <Typography variant="h3" style={styles.sectionTitle}>3. Styling & Theming</Typography>
        <Typography variant="body" color="muted">
          The app primarily uses Tailwind CSS via `NativeWind` mapped carefully to our `src/constants/Colors.ts` Palette for token-based styling ensuring Dark/Light mode readiness.
        </Typography>
      </Card>

      <View style={styles.footer}>
        <Typography variant="caption" color="muted" className="text-center">
          Happy Coding! - Grand Marketplace Boilerplate
        </Typography>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: LayoutSpacing.lg,
  },
  section: {
    marginBottom: LayoutSpacing.lg,
    padding: LayoutSpacing.lg,
  },
  sectionTitle: {
    marginBottom: LayoutSpacing.sm,
  },
  footer: {
    marginTop: LayoutSpacing.xl,
    paddingBottom: LayoutSpacing.xxl,
  }
});
