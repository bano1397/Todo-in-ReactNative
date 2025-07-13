import React, { useState } from 'react';
import { View, Alert, ActivityIndicator } from 'react-native';
import { onGoogleButtonPress } from '../auth/firebaseAuth';
import SocialButton from './SocialButton';

export default function LoginScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      const result = await onGoogleButtonPress();
      const user = result.user;
      console.log("✅ Google sign-in successful:", user);
      navigation.replace('Home', { user });
    } catch (err) {
      console.error("❌ Google login failed:", err);
      Alert.alert('Login Failed', 'Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {loading ? <ActivityIndicator /> : (
        <SocialButton
          icon="google"
          text="Continue with Google"
          onPress={handleGoogleLogin}
        />
      )}
    </View>
  );
}
