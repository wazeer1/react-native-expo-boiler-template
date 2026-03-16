import { Stack } from 'expo-router';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '../store';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useThemeColor } from '../hooks/useThemeColor';

const queryClient = new QueryClient();

export default function RootLayout() {
  const themeColors = useThemeColor();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: themeColors.background } }}>
            {/* The index.tsx acts as the splash screen to decide routing */}
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" options={{ animation: 'fade' }} />
            <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
          </Stack>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}
