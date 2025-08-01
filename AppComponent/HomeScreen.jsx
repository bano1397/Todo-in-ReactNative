// / ===== 2. HomeScreen.js - Enhanced with better token management =====
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert, ScrollView, StyleSheet } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import { GoogleSignin } from '@react-native-google-signin/google-signin';

export default function HomeScreen({ route }) {
  const { user } = route.params || {};
  const [fcmToken, setFcmToken] = useState('');
  const [targetToken, setTargetToken] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [accessToken, setAccessToken] = useState('');

  useEffect(() => {
    // Get device's FCM token
    getFCMToken();

    // Handle foreground messages
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log("📩 Foreground message received:", remoteMessage);
      Alert.alert(
        remoteMessage.notification?.title || 'Notification',
        remoteMessage.notification?.body,
        [{ text: 'OK' }]
      );
    });

    // Get fresh access token
    getAccessToken();

    return unsubscribe;
  }, []);

  const getFCMToken = async () => {
    try {
      const token = await messaging().getToken();
      console.log('✅ My FCM Token:', token);
      setFcmToken(token);
    } catch (error) {
      console.error('❌ Failed to get FCM token:', error);
    }
  };

  const getAccessToken = async () => {
    try {
      // Get fresh access token from Google
      const tokens = await GoogleSignin.getTokens();
      console.log('✅ Access token obtained');
      setAccessToken(tokens.accessToken);
    } catch (error) {
      console.error('❌ Failed to get access token:', error);
      Alert.alert('Token Error', 'Failed to get access token. Try logging in again.');
    }
  };

  const sendNotification = async () => {
    if (!targetToken || !title || !body) {
      Alert.alert("Missing Info", "Please fill all fields.");
      return;
    }

    if (!accessToken) {
      Alert.alert("Token Error", "No access token available. Try refreshing.");
      await getAccessToken();
      return;
    }

    console.log("📦 Sending Notification to:", targetToken);
    console.log("📬 Message:", { title, body });

    const message = {
      message: {
        token: targetToken,
        notification: {
          title,
          body,
        },
        data: {
          customData: 'Some custom data',
          timestamp: Date.now().toString()
        },
        android: {
          priority: 'high',
          notification: {
            sound: 'default',
            channelId: 'default'
          }
        }
      }
    };

    try {
      const res = await fetch('https://fcm.googleapis.com/v1/projects/myapp-b6f13/messages:send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message)
      });

      const data = await res.json();
      console.log('✅ Push response from FCM:', data);

      if (res.ok && data.name) {
        Alert.alert('✅ Success', 'Notification sent successfully!');
        // Clear form after successful send
        setTitle('');
        setBody('');
      } else {
        console.error('❌ FCM Error:', data);
        Alert.alert('❌ Failed to Send', data.error?.message || 'Unknown error occurred');
      }
    } catch (error) {
      console.error('❌ Push send failed:', error);
      Alert.alert('❌ Network Error', 'Check your internet connection and try again.');
    }
  };

  const copyToClipboard = (text) => {
    // You'll need to install @react-native-clipboard/clipboard
    // import Clipboard from '@react-native-clipboard/clipboard';
    // Clipboard.setString(text);
    Alert.alert('Info', 'Token copied to clipboard (install clipboard package)');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.welcomeText}>Welcome, {user?.displayName || 'Unknown User'}</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📱 My FCM Token</Text>
        <Text style={styles.tokenText}>{fcmToken}</Text>
        <Button 
          title="📋 Copy Token" 
          onPress={() => copyToClipboard(fcmToken)}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🚀 Send Notification</Text>
        
        <TextInput
          placeholder="Receiver FCM Token"
          value={targetToken}
          onChangeText={setTargetToken}
          style={styles.input}
          multiline
        />
        
        <TextInput
          placeholder="Notification Title"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />
        
        <TextInput
          placeholder="Notification Body"
          value={body}
          onChangeText={setBody}
          style={styles.input}
          multiline
        />

        <Button 
          title="🚀 Send Push Notification" 
          onPress={sendNotification}
          color="#007AFF"
        />
      </View>

      <View style={styles.section}>
        <Button 
          title="🔄 Refresh Access Token" 
          onPress={getAccessToken}
          color="#28a745"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5'
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  section: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10
  },
  tokenText: {
    fontSize: 12,
    color: '#666',
    marginBottom: 10,
    padding: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 5
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#fff'
  }
});