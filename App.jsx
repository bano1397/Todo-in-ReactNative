import { View, Text, Alert } from 'react-native';
import React, { useEffect } from 'react';
import { PermissionsAndroid } from 'react-native';
const App = () => {
  useEffect(() => {
    requestPermissionAndroid();
  }, []);
  const requestPermissionAndroid = async () => {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      Alert.alert('Permission Granted');
    } else {
      Alert.alert('Permission Denied');
    }
  };

  return (
    <View>
      <Text>App</Text>
    </View>
  );
};

export default App;