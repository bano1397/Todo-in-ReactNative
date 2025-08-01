// screens/CalendarScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function CalendarScreen({ navigation }) {
  const [selectedDate, setSelectedDate] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select a Date</Text>
      <Text style={styles.subtitle}>
        Choose a suitable day to book your service.
      </Text>

      <Calendar
        onDayPress={(day) => setSelectedDate(day.dateString)}
        markedDates={{
          [selectedDate]: {
            selected: true,
            selectedColor: '#4F46E5',
          },
        }}
        theme={{
          todayTextColor: '#4F46E5',
          arrowColor: '#4F46E5',
          textDayFontWeight: '500',
          textMonthFontWeight: 'bold',
        }}
        style={styles.calendar}
      />

      <TouchableOpacity
        style={[
          styles.button,
          { backgroundColor: selectedDate ? '#4F46E5' : '#D1D5DB' },
        ]}
        disabled={!selectedDate}
        onPress={() => {
          console.log('Selected Date:', selectedDate);
          navigation.navigate('Splash'); // or Home screen if you create one
        }}
      >
        <Text style={styles.buttonText}>Confirm Date</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#fff',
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
    marginBottom: 20,
  },
  calendar: {
    marginBottom: 30,
    borderRadius: 10,
    overflow: 'hidden',
  },
  button: {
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
