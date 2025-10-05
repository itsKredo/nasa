import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Linking } from 'react-native';

export default function CalmingToolsScreen() {
  const [isBreathingVisible, setIsBreathingVisible] = useState(false);
  const [isMusicVisible, setIsMusicVisible] = useState(false);

  // Function to start a breathing exercise
  const startBreathingExercise = () => {
    setIsBreathingVisible(!isBreathingVisible);
  };

  // Function to start calming music
  const playCalmingMusic = () => {
    Linking.openURL('https://www.youtube.com/watch?v=1ZYbU82GVz4').catch((err) =>
      console.error("An error occurred while opening the music URL", err)
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calming Tools</Text>

      {/* Breathing Exercise Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={startBreathingExercise}
      >
        <Text style={styles.buttonText}>
          {isBreathingVisible ? 'Stop Breathing Exercise' : 'Start Breathing Exercise'}
        </Text>
      </TouchableOpacity>

      {isBreathingVisible && (
        <View style={styles.exerciseContainer}>
          <Text style={styles.exerciseText}>Breathe in for 4 seconds...</Text>
          <Text style={styles.exerciseText}>Hold for 4 seconds...</Text>
          <Text style={styles.exerciseText}>Breathe out for 4 seconds...</Text>
          <Text style={styles.exerciseText}>Repeat for 5 minutes.</Text>
        </View>
      )}

      {/* Calming Music Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={playCalmingMusic}
      >
        <Text style={styles.buttonText}>Play Calming Music</Text>
      </TouchableOpacity>

      {/* Placeholder for other calming tools */}
      <View style={styles.otherTools}>
        <Text style={styles.otherText}>Additional calming tools coming soon...</Text>
      </View>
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0000FF',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#FF4500',
    padding: 15,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  exerciseContainer: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#B0E0E6',
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  exerciseText: {
    fontSize: 16,
    color: '#000',
    textAlign: 'center',
    marginVertical: 5,
  },
  otherTools: {
    marginTop: 30,
    padding: 10,
    backgroundColor: '#E6E6FA',
    borderRadius: 8,
    width: '80%',
    alignItems: 'center',
  },
  otherText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  },
});
