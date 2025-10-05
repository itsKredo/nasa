import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // Importing icons library

export default function KidsHomeScreen({ navigation }) {
  const [time, setTime] = useState(new Date());
  const [emotionLogs, setEmotionLogs] = useState([]); // To store the emotion logs

  // Update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer); // Clear the timer when component unmounts
  }, []);

  // Get the current greeting based on the time of day
  const currentHour = time.getHours();
  const getGreeting = () => {
    if (currentHour < 12) {
      return 'Good Morning';
    } else if (currentHour < 18) {
      return 'Good Afternoon';
    } else {
      return 'Good Evening';
    }
  };

  // Format the date to "Day, Month, Year"
  const formattedDate = time.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  // Function to log the selected emotion
  const logEmotion = (emotion) => {
    setEmotionLogs((prevLogs) => [...prevLogs, emotion]);
  };

  return (
    <ImageBackground
      source={require('../assets/lo.png')} // Make sure the image exists in the correct path
      style={styles.backgroundImage} // Apply full-screen background image
      resizeMode="cover" // Ensures the image covers the whole screen
    >
      <View style={styles.container}>
        {/* All content inside a main box */}
        <View style={styles.mainBox}>
          {/* Profile Icon */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.icon} onPress={() => navigation.navigate('KidsProfile')}>
              <Icon name="account-circle" size={30} color="black" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.icon}>
              <Icon name="chat" size={30} color="black" />
            </TouchableOpacity>
          </View>

          {/* Welcome Message Box */}
          <View style={styles.welcomeBox}>
            <Text style={styles.welcomeText}>{getGreeting()}, Kids!</Text>
            <Text style={styles.dateText}>{formattedDate}</Text>
            <Text style={styles.timeText}>
              {time.getHours()}:{time.getMinutes().toString().padStart(2, '0')}:
              {time.getSeconds().toString().padStart(2, '0')}
            </Text>
          </View>

          {/* Emoji Section */}
          <Text style={styles.emojiText}>How are you feeling today?</Text>
          <View style={styles.emojiRow}>
            <TouchableOpacity style={styles.emoji} onPress={() => logEmotion('😊')}>
              <Text style={styles.emojiIcon}>😊</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emoji} onPress={() => logEmotion('😢')}>
              <Text style={styles.emojiIcon}>😢</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emoji} onPress={() => logEmotion('😡')}>
              <Text style={styles.emojiIcon}>😡</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emoji} onPress={() => logEmotion('😐')}>
              <Text style={styles.emojiIcon}>😐</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.emoji} onPress={() => logEmotion('😆')}>
              <Text style={styles.emojiIcon}>😆</Text>
            </TouchableOpacity>
          </View>

          {/* Log Emotion Button */}
          <TouchableOpacity style={styles.logEmotionButton} onPress={() => alert('Emotion Logged!')}>
            <Text style={styles.buttonText}>Log Emotion</Text>
          </TouchableOpacity>

          {/* Emotion Logs */}
          {emotionLogs.length > 0 && (
            <View style={styles.emotionLogContainer}>
              <Text style={styles.emotionLogHeader}>Emotion Log:</Text>
              {emotionLogs.map((emotion, index) => (
                <Text key={index} style={styles.emotionLogText}>
                  {index + 1}. {emotion}
                </Text>
              ))}
            </View>
          )}
        </View>

        {/* Bottom Buttons at the Bottom */}
        <View style={styles.bottomButtonsContainer}>
          <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('KidsHomeScreen')}>
            <Icon name="home" size={30} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('KidsDashboard')}>
            <Icon name="dashboard" size={30} color="white" />
          </TouchableOpacity>

          {/* Space between the icons */}
          <TouchableOpacity style={styles.bottomButton} onPress={() => alert('You have new notifications!')}>
            <Icon name="notifications" size={30} color="red" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.bottomButton}
            onPress={() => navigation.navigate('KidsLogHistory')} // Navigate to KidsLogHistoryScreen when History icon is clicked
          >
            <Icon name="history" size={30} color="white" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.bottomButton} onPress={() => navigation.navigate('KidsSettings')}>
            <Icon name="settings" size={30} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1, // Ensures the background image takes up the full screen
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Semi-transparent overlay to make text readable on top of the background
    borderRadius: 10,
    width: '100%',
  },
  mainBox: {
    flex: 1,
    // Removed background color here to let the background image show
    padding: 20,
    marginBottom: 100, // Leave space for the bottom buttons
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  icon: {
    padding: 10,
  },
  welcomeBox: {
    backgroundColor: 'rgba(0, 0, 255, 0.7)', // Adding a slight transparent blue for the welcome box
    padding: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  dateText: {
    color: 'white',
    fontSize: 16,
    marginTop: 10,
  },
  timeText: {
    color: 'white',
    fontSize: 16,
    marginTop: 10,
  },
  emojiText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  emojiRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  emoji: {
    padding: 10,
  },
  emojiIcon: {
    fontSize: 40, // Larger size for better visibility
  },
  logEmotionButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emotionLogContainer: {
    marginTop: 20,
    paddingLeft: 10,
  },
  emotionLogHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  emotionLogText: {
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
    backgroundColor: 'orange', // Changed the button color to orange
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '18%', // Adjust width to leave space between icons
    justifyContent: 'center',
  },
});
