import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import messaging from '@react-native-firebase/messaging';

export default function HomeScreen({ route }) {
  const { user } = route.params || {};
  const [fcmToken, setFcmToken] = useState('');
  const [targetToken, setTargetToken] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    // Get device's FCM token
    messaging().getToken().then(token => {
      console.log('✅ My FCM Token:', token);
      setFcmToken(token);
    }).catch(err => {
      console.error('❌ Failed to get FCM token:', err);
    });

    // Handle foreground messages
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log("📩 Foreground message received:", remoteMessage);
      Alert.alert(remoteMessage.notification?.title || 'Notification', remoteMessage.notification?.body);
    });

    return unsubscribe;
  }, []);

  const sendNotification = async () => {
    if (!targetToken || !title || !body) {
      Alert.alert("Missing Info", "Please fill all fields.");
      return;
    }

    console.log("📦 Sending Notification to:", targetToken);
    console.log("📬 Message:", { title, body });

    const accessToken = 'ya29.c.c0ASRK0Ga9zt6wOqmHBCabYw_-xLShn4-w-RW_0AjlhtBQ15myKYS5vEoPVCM0t9e_zSYXShV7PrC0mRDGUIaIC1LdfUH4rBj2P05E0ExO26m4SYRnMFlLgf4FulARP2i9-M00Lp8sK9iSOFz9hTbNCtZNaiu5B147ElHyLSvx_jfL0Vh6jC5xCfZJrvab5IhpfkW7CuUboRBTV-diBZjjOgSrVDOvL-aEMhlrychdPAj8-RBRZtxi9K28p6rm3M-9T62RqdGVBZSE0LFXJLkmAK_LJbCwQgwooWkV8ZGpylcYaJEa6GGy9FyJ1iKjVW8y7tI4AMbDRZw8jSqbYkSQ1rVX8dUnCZy33W95T0al2aLB__hMnHiDBBRL7gT387A52peqrFqIi71IiQ-5FzwUQWZvsJFUWZfI7f5VVd3-nfmuoVfcRWr4onywhxaWtmleRJvd1laz82yn5l9zl5U-b9sROdpoo2d3jxwSqQktyM0OzUf1lQQqJbt_ZnB6I5RO6adf92Isxb0M24t7jIkVhJinQe-rRQudlpqSjieZVjS1Xwbp5-ylz2vglSdwf88SxBWnRSvxl82_a-2Ss22yubtYtxIl0rF8Xvrg3db-euuv_4iVl5ImO8zQM1-f8Vc1z-l7l4OvzmUek-YyYngsas21Ionhrmze6UYza3x9WWScbtS4ZuU-ZszlzsuSqolesBu5IkbMlrejZ9Ows-4kgxyui_Frbtbl9XXtY09dkz5dYZb54xXIszuSIantgMQ8oQe9imjdkmtZfhRBIoSnjmaniXbIZlj4Mnox4xV2_bkkiMziJ_d2Qrm4Imj8vO4Ry04oF__kbOd0R_OySx55kM5krdF43ZVOe4UmW-304-neg5uXkRzcVyMff-tssRvZal4Bndh0IpjhvonfdiQgftaScZp_iVwiQ-tzqgJSoJdRUvmsM-2af5l9vVahQ_5Xiv6841Q9mrs9jBi3ohBfs4-OpMpyYge2VxbBiyy_BQhXenS8wrXazXR'; // Refresh every 1 hour
    const message = {
      message: {
        token: targetToken,
        notification: {
          title,
          body,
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

      if (data.name) {
        Alert.alert('✅ Success', 'Notification sent successfully!');
      } else {
        Alert.alert('⚠️ Warning', 'Request sent but no success confirmation.');
      }
    } catch (error) {
      console.error('❌ Push send failed:', error);
      Alert.alert('❌ Failed to Send', 'Check token and server auth.');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome, {user?.displayName || 'Unknown User'}</Text>

      <Text style={{ marginTop: 20 }}>📱 My Token (for other device to send to):</Text>
      <Text selectable style={{ color: 'grey', marginVertical: 10 }}>{fcmToken}</Text>

      <TextInput
        placeholder="Receiver FCM Token"
        value={targetToken}
        onChangeText={setTargetToken}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
        multiline
      />
      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, marginBottom: 10, padding: 8 }}
      />
      <TextInput
        placeholder="Body"
        value={body}
        onChangeText={setBody}
        style={{ borderWidth: 1, marginBottom: 20, padding: 8 }}
      />

      <Button title="🚀 Send Push Notification" onPress={sendNotification} />
    </View>
  );
}
