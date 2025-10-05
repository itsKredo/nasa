import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Alert, ImageBackground, ActivityIndicator } from 'react-native';
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'; // Firebase Authentication
import { getFirestore, doc, getDoc } from 'firebase/firestore'; // Firestore for querying user type
import { firebaseAuth } from '../screens/firebaseConfig'; // Firebase Auth instance
import { firestore } from '../screens/firebaseConfig'; // Firestore instance

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState(''); // Username or Email input
  const [password, setPassword] = useState(''); // Password input
  const [loading, setLoading] = useState(false); // Loading spinner state

  const handleLogin = async () => {
    if (username === '' || password === '') {
      Alert.alert('Error', 'Please enter both email and password');
      return;
    }

    setLoading(true);

    try {
      const auth = getAuth(); // Get Firebase Auth instance
      const userCredential = await signInWithEmailAndPassword(auth, username, password); // Sign in with Firebase Authentication
      const user = userCredential.user;

      if (user) {
        // Fetch user type from Firestore after successful login
        const userRef = doc(firestore, 'users', user.uid); // Assuming your Firestore collection is named 'users'
        const userDoc = await getDoc(userRef);

        if (userDoc.exists()) {
          const userData = userDoc.data();
          const userType = userData.userType; // Assuming you have a field 'userType' in your Firestore document

          setLoading(false); // Hide loading spinner after successful login

          // Success message via popup alert
          Alert.alert('Success', 'Login successful! Welcome ' + user.email);

          // Navigate based on the user type fetched from Firestore
          if (userType === 'kids') {
            navigation.navigate('KidsHome');
          } else if (userType === 'parents') {
            navigation.navigate('ParentsHome');
          } else if (userType === 'grownup') {
            navigation.navigate('GrownUpHome');
          } else {
            Alert.alert('Error', 'Unknown user type');
          }
        } else {
          setLoading(false);
          Alert.alert('Error', 'User data not found in the database');
        }
      }
    } catch (error) {
      setLoading(false);
      console.log('Login error:', error); // Debugging the error

      // Handle different Firebase errors
      if (error.code === 'auth/invalid-email') {
        Alert.alert('Error', 'Invalid email address');
      } else if (error.code === 'auth/wrong-password') {
        Alert.alert('Error', 'Incorrect password');
      } else if (error.code === 'auth/user-not-found') {
        Alert.alert('Error', 'No user found with this email');
      } else {
        Alert.alert('Error', 'Login failed. Please try again.');
      }
    }
  };

  return (
    <ImageBackground
      source={require('../assets/login.png')}
      style={styles.container}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Emoticare..</Text>

        <TextInput
          style={styles.input}
          placeholder=" Email"
          value={username}
          onChangeText={setUsername}
        />
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        {/* Show loading spinner while authenticating */}
        {loading ? (
          <ActivityIndicator size="large" color="#4CAF50" style={styles.loading} />
        ) : (
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
        )}

        <View style={styles.bottomContainer}>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.linkText}>Don't have an account?</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => Alert.alert('Forgot Password', 'Password reset link sent to your email')}>
            <Text style={styles.linkText}>Forgot Password?</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: '100%',
  },
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Adds transparency to the background image
    padding: 20,
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 15,
    paddingLeft: 15,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#4CAF50', // Green color for login button
    padding: 15,
    borderRadius: 8,
    marginBottom: 30,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  linkText: {
    color: 'white',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  loading: {
    marginBottom: 20,
  },
});
