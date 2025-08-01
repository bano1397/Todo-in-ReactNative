import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

const WelcomeScreen = ({navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.imageContainer}>
        <Image
          source={require('../assets/cleaning.png')} 
          style={styles.image}
          resizeMode="contain"
        />;
      </View>

      {/* Dots */}
      {/* <View style={styles.dotsContainer}>
        <View style={styles.dotInactive} />
        <View style={styles.dotActive} />
        <View style={styles.dotInactive} />
      </View> */}

      {/* Text Content */}
      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Welcome to <Text style={styles.highlight}>Home Service</Text>
        </Text>
        <Text style={styles.subtitle}>
          Our service is to help you to clean your house as quick as possible.
        </Text>
      </View>

      {/* Get Started Button */}
      <TouchableOpacity 
  style={styles.button} 
  onPress={() => navigation.navigate('LoginOptions')}
>
  <Text style={styles.buttonText}>Get Started</Text>
</TouchableOpacity>

    </SafeAreaView>
  );
};

export default WelcomeScreen;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 80,
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  image: {
    width: 300,
    height: 300,
  },
  textContainer: {
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 52,
    fontWeight: '600',
    color: '#000',
    textAlign: 'center',
  },
  highlight: {
    color: '#4A6CF7',
  },
  subtitle: {
    fontSize: 14,
    color: '#555',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4A6CF7',
    paddingVertical: 15,
    paddingHorizontal: 80,
    borderRadius: 10,
    marginBottom: 30,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
