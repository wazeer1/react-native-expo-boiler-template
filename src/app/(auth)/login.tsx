import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View
} from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'expo-router';
import { Typography } from '../../components/ui/Typography';
import { ControlledInput } from '../../components/ui/ControlledInput';
import { Button } from '../../components/ui/Button';
import { Spacing as LayoutSpacing } from '../../constants/Spacing';
import { useThemeColor } from '../../hooks/useThemeColor';
import { useAppDispatch } from '../../store/hooks';
import { setAuthToken, setUser } from '../../features/auth/authSlice';
import { useGoogleAuth } from '../../hooks/useGoogleAuth';

const loginSchema = z.object({
  emailOrPhone: z.string().min(1, 'Email or Phone is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  
  const { signIn, isLoading: isGoogleLoading, error: googleError } = useGoogleAuth();

  const { control, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    try {
      // Fake API Call Logic
      setTimeout(() => {
        dispatch(setAuthToken('mock-jwt-token'));
        dispatch(setUser({ id: '1', name: 'Demo User', contact: data.emailOrPhone }));
        router.replace('/(tabs)');
        setIsLoading(false);
      }, 1000);
    } catch (error) {
      console.error(error);
      setIsLoading(false);
    }
  };

  const themeColors = useThemeColor();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: themeColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">

        <View style={styles.header}>
          <Typography variant="h1" className="text-center">Welcome Back</Typography>
          <Typography variant="body" color="muted" className="text-center" style={{ marginTop: LayoutSpacing.sm }}>
            Login to your Grand Marketplace account
          </Typography>
        </View>

        <View style={styles.formContainer}>
          <ControlledInput
            control={control}
            name="emailOrPhone"
            label="Email or Phone Number"
            placeholder="Enter your email or phone"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.emailOrPhone?.message}
          />

          <ControlledInput
            control={control}
            name="password"
            label="Password"
            placeholder="Enter your password"
            secureTextEntry
            error={errors.password?.message}
          />

          <Button
            title="Log In"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            className="mt-4"
          />

          <View style={styles.dividerContainer}>
            <View style={[styles.line, { backgroundColor: themeColors.border }]} />
            <Typography variant="caption" color="muted" style={{ marginHorizontal: LayoutSpacing.sm }}>
              OR
            </Typography>
            <View style={[styles.line, { backgroundColor: themeColors.border }]} />
          </View>

          <Button
            title="Continue with Google"
            variant="outline"
            onPress={signIn}
            loading={isGoogleLoading}
            className="mb-8"
          />

          {googleError && (
            <Typography variant="body" className="text-error text-center mb-4">
              {googleError}
            </Typography>
          )}

          <View style={styles.footer}>
            <Typography variant="body" color="muted">Don't have an account? </Typography>
            <Typography
              variant="body"
              color="primary"
              weight="semibold"
              onPress={() => router.push('/(auth)/signup')}
            >
              Sign Up
            </Typography>
          </View>
        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: LayoutSpacing.lg,
    justifyContent: 'center',
  },
  header: {
    marginBottom: LayoutSpacing.xxl,
  },
  formContainer: {
    width: '100%',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: LayoutSpacing.lg,
  },
  line: {
    flex: 1,
    height: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
