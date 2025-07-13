// ===== 1. App.js - Main App Component =====
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import messaging from '@react-native-firebase/messaging';
import { PermissionsAndroid, Platform, Alert } from 'react-native';
import LoginScreen from './AppComponent/LoginScreen';
import HomeScreen from './AppComponent/HomeScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => {
    // Configure Google Sign-in
    GoogleSignin.configure({
      webClientId: '579850818787-bq5vrgh52l0stjk1rpk3ukj617vhjns4.apps.googleusercontent.com'
    });

    // Request notification permissions
    requestNotificationPermission();

    // Handle background/quit state notifications
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('📩 Background message received:', remoteMessage);
    });

    // Handle notification when app is opened from quit state
    messaging().getInitialNotification().then(remoteMessage => {
      if (remoteMessage) {
        console.log('📩 Notification caused app to open from quit state:', remoteMessage);
      }
    });

    // Handle notification when app is in background
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log('📩 Notification caused app to open from background:', remoteMessage);
    });

  }, []);

  const requestNotificationPermission = async () => {
    try {
      if (Platform.OS === 'android') {
        if (Platform.Version >= 33) {
          const granted = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
          );
          if (granted === PermissionsAndroid.RESULTS.GRANTED) {
            console.log('✅ Notification permission granted');
          } else {
            console.log('❌ Notification permission denied');
          }
        }
      } else {
        // For iOS
        const authStatus = await messaging().requestPermission();
        const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED || 
                        authStatus === messaging.AuthorizationStatus.PROVISIONAL;
        if (enabled) {
          console.log('✅ iOS notification permission granted');
        }
      }
    } catch (error) {
      console.error('❌ Permission request failed:', error);
    }
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}