// screens/FingerprintScreen.js
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons'; // for fingerprint icon

export default function FingerprintScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.iconWrapper}>
        <Icon name="finger-print-outline" size={100} color="#4F46E5" />
      </View>

      <Text style={styles.title}>Enable Fingerprint</Text>
      <Text style={styles.subtitle}>
        Add a fingerprint to make your account more secure.
      </Text>

      <TouchableOpacity
        style={styles.continueButton}
        onPress={() => navigation.navigate('FingerprintSuccess')}
      >
        <Text style={styles.continueText}>Continue</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Calendar')}>
        <Text style={styles.skipText}>Skip for now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  iconWrapper: {
    backgroundColor: '#EEF2FF',
    padding: 30,
    borderRadius: 100,
    marginBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  continueButton: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
  },
  continueText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  skipText: {
    color: '#6B7280',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
});
