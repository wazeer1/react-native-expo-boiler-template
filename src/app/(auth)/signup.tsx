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
import { useAppDispatch } from '../../store/hooks';
import { setAuthToken, setUser } from '../../features/auth/authSlice';
import { Typography } from '../../components/ui/Typography';
import { ControlledInput } from '../../components/ui/ControlledInput';
import { Button } from '../../components/ui/Button';
import { Spacing as LayoutSpacing } from '../../constants/Spacing';
import { useThemeColor } from '../../hooks/useThemeColor';

const signupSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email is required'),
  phone: z.string().regex(/^\\+91[0-9]{10}$/, 'Must be valid India +91 number'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type SignupFormData = z.infer<typeof signupSchema>;

export default function SignupScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const { control, handleSubmit, formState: { errors } } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: { phone: '+91' },
  });

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true);
    try {
      // Mock account creation wait
      setTimeout(() => {
        setIsLoading(false);
        // After signup success, user navigates back to Login
        router.back();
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
          <Typography variant="h1" className="text-center">Create Account</Typography>
          <Typography variant="body" color="muted" className="text-center" style={{ marginTop: LayoutSpacing.sm }}>
            Join Grand Marketplace today
          </Typography>
        </View>

        <View style={styles.formContainer}>
          <ControlledInput
            control={control}
            name="fullName"
            label="Full Name"
            placeholder="John Doe"
            error={errors.fullName?.message}
          />

          <ControlledInput
            control={control}
            name="email"
            label="Email Address"
            placeholder="john@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
            error={errors.email?.message}
          />

          <ControlledInput
            control={control}
            name="phone"
            label="Phone Number"
            placeholder="+919876543210"
            keyboardType="phone-pad"
            error={errors.phone?.message}
          />
          
          <ControlledInput
            control={control}
            name="password"
            label="Password"
            placeholder="Create a strong password"
            secureTextEntry
            error={errors.password?.message}
          />

          <Button 
            title="Create Account" 
            onPress={handleSubmit(onSubmit)} 
            loading={isLoading}
            className="mt-4 mb-8"
          />

          <View style={styles.footer}>
            <Typography variant="body" color="muted">Already have an account? </Typography>
            <Typography 
              variant="body" 
              color="primary" 
              weight="semibold"
              onPress={() => router.back()}
            >
              Log In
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
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
