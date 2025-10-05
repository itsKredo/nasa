import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Linking } from 'react-native';

export default function SupportScreen() {
  
  // Function to handle the call to a helpline number
  const callHelpline = (number) => {
    Linking.openURL(`tel:${number}`).catch((err) =>
      console.error("An error occurred while attempting to call the helpline", err)
    );
  };

  // Function to open a website with support resources
  const openSupportWebsite = (url) => {
    Linking.openURL(url).catch((err) =>
      console.error("An error occurred while opening the website", err)
    );
  };

  // Function to show an alert for selecting support resources
  const showSupportOptions = () => {
    Alert.alert(
      'Support Resources',
      'Choose an option for support:',
      [
        { text: 'Call Helpline', onPress: () => callHelpline('8891115593') }, // Replace with real helpline number
        { text: 'Visit Support Website', onPress: () => openSupportWebsite('https://www.support.com') }, // Replace with actual support website
        { text: 'Cancel', style: 'cancel' },
      ],
      { cancelable: true }
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Support Resources</Text>
      <Text style={styles.description}>Click the button below to connect with support resources.</Text>

      {/* Button to show support options */}
      <TouchableOpacity style={styles.button} onPress={showSupportOptions}>
        <Text style={styles.buttonText}>Get Help</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#FF4500', // Red-Orange color for the button
    padding: 15,
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

