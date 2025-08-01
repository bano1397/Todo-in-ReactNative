// screens/LoginOptionsScreen.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome'; // for Facebook, Google icons

export default function LoginOptionsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require('../assets/welcome-illustration.png')} // Placeholder illustration
        style={styles.image}
      />
      <Text style={styles.title}>Let's you in</Text>

      <TouchableOpacity style={styles.socialButton}>
        <Icon name="facebook" size={20} color="#1877F2" />
        <Text style={styles.socialText}>Continue with Facebook</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Icon name="google" size={20} color="#DB4437" />
        <Text style={styles.socialText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <Icon name="apple" size={20} color="#000000" />
        <Text style={styles.socialText}>Continue with Apple</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>or</Text>

      <TouchableOpacity
        style={styles.passwordButton}
        onPress={() => navigation.navigate('LoginPassword')}
      >
        <Text style={styles.passwordText}>Sign in with password</Text>
      </TouchableOpacity>

      <View style={styles.signup}>
        <Text>Don’t have an account? </Text>
        <Text style={{ color: '#4F46E5' }}>Sign up</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  image: { width: 180, height: 180, marginBottom: 30, resizeMode: 'contain' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  socialButton: {
    width: '100%',
    borderColor: '#D1D5DB',
    borderWidth: 1,
    padding: 14,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  socialText: { marginLeft: 10, fontSize: 16, color: '#111827' },
  orText: { fontSize: 16, color: '#6B7280', marginVertical: 20 },
  passwordButton: {
    width: '100%',
    padding: 14,
    backgroundColor: '#4F46E5',
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  passwordText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  signup: { flexDirection: 'row', marginTop: 20 }
});
