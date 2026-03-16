import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Typography } from '../../components/ui/Typography';
import { Button } from '../../components/ui/Button';
import { useThemeColor } from '../../hooks/useThemeColor';
import { Spacing as LayoutSpacing } from '../../constants/Spacing';
import { useAppDispatch } from '../../store/hooks';
import { logout } from '../../features/auth/authSlice';

export default function ProfileScreen() {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  const themeColors = useThemeColor();

  return (
    <View style={[styles.container, { backgroundColor: themeColors.background }]}>
      <Typography variant="h1" className="mb-2">Profile</Typography>
      <Typography variant="body" color="muted" className="mb-8 text-center">
        This is a placeholder for the User Profile screen.
      </Typography>
      
      <Button 
        title="Log Out" 
        variant="outline"
        onPress={handleLogout}
        className="w-full"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: LayoutSpacing.lg,
  },
});
