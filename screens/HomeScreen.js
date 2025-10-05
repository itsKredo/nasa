import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Image } from 'react-native';

const HomeScreen = ({ navigation }) => {
  const [studentName, setStudentName] = useState('');
  const [studentAge, setStudentAge] = useState('');
  const [studentCode, setStudentCode] = useState('');
  const [isRegistered, setIsRegistered] = useState(false);

  // Function to generate a unique student code
  const generateCode = () => {
    return Math.floor(Math.random() * 10000) + 1000; // Generates a 4-digit code
  };

  const handleRegister = () => {
    if (!studentName || !studentAge) {
      Alert.alert("Please fill in all fields.");
      return;
    }

    // Simulate student registration and generate a code
    const code = generateCode();
    setStudentCode(code);
    setIsRegistered(true);
  };

  return (
    <View style={styles.container}>
      {/* Fun and Kid-friendly Image */}
      <Image 
        source={require('../assets/profile icon.png')}  // Add a fun image for kids (replace with actual image path)
        style={styles.image}
      />

      <Text style={styles.title}>Welcome, Future Explorer!</Text>

      <Text style={styles.subtitle}>Ready to start your journey? Let's get you registered!</Text>

      {/* Registration Form */}
      {!isRegistered ? (
        <View style={styles.registrationContainer}>
          <TextInput
            style={styles.input}
            placeholder="Your Name"
            value={studentName}
            onChangeText={setStudentName}
          />
          <TextInput
            style={styles.input}
            placeholder="Your Age"
            value={studentAge}
            onChangeText={setStudentAge}
            keyboardType="numeric"
          />

          <TouchableOpacity style={styles.submitButton} onPress={handleRegister}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.registeredMessageContainer}>
          <Text style={styles.registeredMessage}>
            Congratulations, {studentName}! You're all set for your next adventure!
          </Text>
          <Text style={styles.codeText}>Your Unique Code: {studentCode}</Text>

          <TouchableOpacity
            style={styles.continueButton}
            onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.buttonText}>Link with Parent</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Parent Registration Section */}
      <View style={styles.parentSection}>
        <Text style={styles.subtitle}>Parents, Help Me Begin the Journey!</Text>
        
        <TouchableOpacity
          style={styles.authButton}
          onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.buttonText}>Create Your Account</Text>
        </TouchableOpacity>
        
        <Text style={styles.orText}>OR</Text>
        
        <TouchableOpacity
          style={styles.authButton}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Already Have an Account?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

// Style definitions
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ff7f50', // A fun, bright color (coral)
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 15,
  },
  input: {
    width: '80%',
    padding: 10,
    marginBottom: 10,
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 5,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  registrationContainer: {
    width: '100%',
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  submitButton: {
    backgroundColor: '#4a90e2', // Playful blue
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  registeredMessageContainer: {
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  registeredMessage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#34c759',
    textAlign: 'center',
    marginBottom: 20,
  },
  codeText: {
    fontSize: 16,
    color: '#ff7f50', // Fun orange color for the code
    marginBottom: 20,
  },
  continueButton: {
    backgroundColor: '#34c759', // Playful green
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 5,
  },
  parentSection: {
    marginTop: 40,
    padding: 20,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  orText: {
    fontSize: 16,
    color: '#333333',
    marginVertical: 10,
  },
  authButton: {
    backgroundColor: '#34c759', 
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 5,
    marginVertical: 10,
  },
  image: {
    width: 200, // Set your image size here
    height: 200,
    marginBottom: 30,
    borderRadius: 100, // To give the image a circular shape
  },
});

export default HomeScreen;
