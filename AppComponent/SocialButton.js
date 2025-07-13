// AppComponent/SocialButton.js
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

const SocialButton = ({ icon, text, onPress, disabled }) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} disabled={disabled}>
      <Text style={styles.text}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 15,
    backgroundColor: '#4285F4',
    borderRadius: 5,
    alignItems: 'center',
    marginVertical: 10
  },
  text: {
    color: '#fff',
    fontWeight: 'bold'
  }
});

export default SocialButton;
