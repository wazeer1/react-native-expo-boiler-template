import { useState, useEffect } from 'react';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { useAuth } from '../context/AuthContext';

// Allows the auth session to resolve properly when returning to the app
WebBrowser.maybeCompleteAuthSession();

export function useGoogleAuth() {
  const { signIn: signInMethod } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Configure Google Auth Request
  // Replace these with your actual OAuth Client IDs from Google Cloud Console
  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID || 'YOUR_IOS_CLIENT_ID.apps.googleusercontent.com',
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID || 'YOUR_ANDROID_CLIENT_ID.apps.googleusercontent.com',
  });

  useEffect(() => {
    handleSignInWithGoogle();
  }, [response]);

  const handleSignInWithGoogle = async () => {
    if (response?.type === 'success') {
      setIsLoading(true);
      setError(null);
      const { authentication } = response;

      try {
        if (!authentication?.accessToken) {
          throw new Error('No access token received from Google');
        }

        // Fetch User profile info from Google API
        const userInfoResponse = await fetch('https://www.googleapis.com/userinfo/v2/me', {
          headers: { Authorization: `Bearer ${authentication.accessToken}` },
        });

        const userInfo = await userInfoResponse.json();

        // Pass the token/userInfo to our AuthContext login function
        // You might want to save userInfo to your backend/db here.
        await signInMethod(authentication.accessToken);
        
      } catch (err: any) {
        console.error('Google Auth Error:', err);
        setError(err.message || 'Failed to authenticate with Google');
      } finally {
        setIsLoading(false);
      }
    } else if (response?.type === 'error') {
      setError(response.error?.message || 'Authentication failed');
    }
  };

  const signIn = async () => {
    setIsLoading(true);
    await promptAsync();
    // setIsLoading is reset in the useEffect handler
  };

  return {
    signIn,
    isLoading: isLoading || !request, // if request isn't ready, still loading
    error,
  };
}
