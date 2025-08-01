// screens/ProfileFilledScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function ProfileFilledScreen({ navigation }) {
  const profileData = {
    name: 'Juli tasnim',
    email: 'hello@doeper.com',
    phone: '01234567892',
    dob: '12/27 2003',
    location: '267 New Avenue Park, New York',
    photo: require('../assets/profile.png'), // Make sure this file exists
  };

  const renderCard = (iconName, value, showCheck = false) => (
    <View style={styles.card}>
      <Icon name={iconName} size={18} color="#6B7280" />
      <Text style={styles.cardText}>{value}</Text>
      {showCheck && <MaterialIcons name="check" size={20} color="#10B981" />}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Fill your Profile</Text>

      {/* Profile Picture */}
      <View style={styles.imageContainer}>
        <Image source={profileData.photo} style={styles.image} />
      </View>

      {/* Info Cards */}
      {renderCard('user', profileData.name, true)}
      {renderCard('mail', profileData.email)}
      {renderCard('phone', profileData.phone)}
      {renderCard('calendar', profileData.dob)}
      {renderCard('map-pin', profileData.location)}

      {/* Continue Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Fingerprint')}
      >
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 24,
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 10,
  },
  imageContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 100,
    resizeMode: 'cover',
  },
  card: {
    backgroundColor: '#F9FAFB',
    borderColor: '#E5E7EB',
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cardText: {
    flex: 1,
    fontSize: 15,
    color: '#374151',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
