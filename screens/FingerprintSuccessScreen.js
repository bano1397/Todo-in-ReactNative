// screens/FingerprintSuccessScreen.js
import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ActivityIndicator,
} from 'react-native';

export default function FingerprintSuccessScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Calendar'); 
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      {/* Modal-style card */}
      <View style={styles.modalCard}>
        <View style={styles.iconWrapper}>
          <Image
            source={require('../assets/profile.png')} // Use a user icon like in your image
            style={styles.icon}
          />
        </View>
        <Text style={styles.title}>Congratulations!</Text>
        <Text style={styles.subtitle}>
          Your account is ready to use. You will be redirected to the home page in a few seconds.
        </Text>

        <ActivityIndicator size="small" color="#4F46E5" style={styles.loader} />
      </View>

      {/* Message under modal */}
      <Text style={styles.footerText}>
        Please put your finger on the fingerprint scanner to get started
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    width: '100%',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  iconWrapper: {
    backgroundColor: '#EEF2FF',
    borderRadius: 100,
    padding: 18,
    marginBottom: 20,
  },
  icon: {
    width: 40,
    height: 40,
    tintColor: '#4F46E5',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F46E5',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    fontSize: 14,
    color: '#4B5563',
    marginBottom: 20,
  },
  loader: {
    marginTop: 10,
  },
  footerText: {
    marginTop: 24,
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
});


