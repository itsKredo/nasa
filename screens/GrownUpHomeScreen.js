import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, TextInput, Button } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Importing icons library

export default function GrownUpHomeScreen({ navigation }) {
  const grownUpName = 'John Doe'; // This can be dynamically set from profile data
  const [emotion, setEmotion] = useState(''); // State to track emotion input

  const handleEmotionInput = (input) => {
    setEmotion(input); // Update the emotion state as user types
  };

  const handleSubmitEmotion = () => {
    console.log('Emotion Submitted:', emotion);
    // Here, you can save or send the emotion data to a server or database if needed.
    setEmotion(''); // Clear the input field after submission
  };

  return (
    <View style={styles.container}>
      {/* Top Bar with Profile and Message Icon */}
      <View style={styles.topBar}>
        {/* Profile Icon */}
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate('GrownUpProfile')}>
          <Image source={require('../assets/profile icon.png')} style={styles.icon} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate('Messages')}>
          <Image source={require('../assets/message icon,png.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>

      {/* Welcome Message Box */}
      <View style={styles.welcomeBox}>
        <Text style={styles.welcomeText}>Welcome, {grownUpName}!</Text>
      </View>

      {/* Emotion Input Box */}
      <View style={styles.emotionBox}>
        <Text style={styles.emotionText}>How are you feeling today?</Text>
        <TextInput
          style={styles.emotionInput}
          value={emotion}
          onChangeText={handleEmotionInput}
          placeholder="Enter your emotion..."
        />
        <Button title="Submit Emotion" onPress={handleSubmitEmotion} />
      </View>

      {/* Bottom Buttons with Only Icons */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={() => navigation.navigate('CalmingTools')}>
          <Icon name="spa" size={30} color="white" /> {/* Calming/Relaxation Icon */}
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('GrownUpDashboard')}>
          <Icon name="dashboard" size={30} color="white" />
        </TouchableOpacity>
        
        {/* SOS Button with Alert Icon that navigates to Support Screen */}
        <TouchableOpacity
          style={[styles.bottomButton, styles.sosButton]}
          onPress={() => navigation.navigate('Support')}>
          <Icon name="warning" size={30} color="white" /> {/* Using warning icon for SOS */}
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('GrownUpHistory')}>
          <Icon name="history" size={30} color="white" /> {/* History Icon */}
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('GrownUpSettings')}>
          <Icon name="settings" size={30} color="white" /> {/* Settings Icon */}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0', // Light grey background
    padding: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  iconContainer: {
    alignItems: 'center',
  },
  icon: {
    width: 30,
    height: 30,
  },
  welcomeBox: {
    backgroundColor: '#0000FF', // Blue color
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  emotionBox: {
    backgroundColor: '#F0E68C', // Light yellow background for emotion input
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
  },
  emotionText: {
    fontSize: 18,
    color: '#333',
    marginBottom: 10,
  },
  emotionInput: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  bottomButtonsContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 10, // Added horizontal padding to space out the icons
  },
  bottomButton: {
    backgroundColor: '#FFA500', // Orange color for bottom buttons
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '18%', // Adjust width to leave space between icons
    justifyContent: 'center',
  },
  sosButton: {
    backgroundColor: '#FF4500', // Red-Orange color for SOS button
  },
});
