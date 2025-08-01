import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

export default function ProfileFormScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <Text style={styles.title}>Fill your Profile</Text>

      {/* Profile Icon */}
      <View style={styles.profileContainer}>
        <View style={styles.profileCircle}>
          <Icon name="user" size={40} color="#9CA3AF" />
        </View>
        <TouchableOpacity style={styles.editIcon}>
          <MaterialIcons name="edit" size={18} color="#6366F1" />
        </TouchableOpacity>
      </View>

      {/* Profile Options */}
      <View style={styles.cardList}>
        {renderCard('user', 'Use ', 'Username')}
        {renderCard('mail', 'Use ', 'Email address')}
        {renderCard('phone', 'Use ', 'phone number')}
        {renderCard('calendar', 'Use ', 'Date of Birth')}
        {renderCard('map-pin', 'Use ', 'Location')}
      </View>

      {/* Next Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('ProfileFilled')} // go to input screen
      >
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Custom render card function
const renderCard = (iconName, prefix, highlight) => (
  <TouchableOpacity style={styles.card} key={highlight}>
    <View style={styles.cardContent}>
      <Icon name={iconName} size={20} color="#6B7280" style={{ marginRight: 10 }} />
      <Text style={styles.cardText}>
        {prefix}
        <Text style={{ color: '#6366F1' }}>{highlight}</Text>
      </Text>
    </View>
    <MaterialIcons name="keyboard-arrow-right" size={20} color="#6B7280" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 20,
    color: '#111827',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileCircle: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  editIcon: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    backgroundColor: '#EEF2FF',
    padding: 6,
    borderRadius: 20,
  },
  cardList: {
    gap: 12,
    marginBottom: 40,
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    backgroundColor: '#F9FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardText: {
    fontSize: 15,
    color: '#374151',
  },
  button: {
    backgroundColor: '#4F46E5',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
