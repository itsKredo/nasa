import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';  // Importing icons library

export default function KidsDashboardScreen({ navigation }) {
  const profilePic = require('../assets/icon.png'); // Replace with actual profile image path

  // Timer state (e.g., parents set the usage limit to 2 hours)
  const [timeRemaining, setTimeRemaining] = useState(7200); // 2 hours in seconds (7200)
  const [timerRunning, setTimerRunning] = useState(true); // To control the timer

  // Use effect to decrease time every second
  useEffect(() => {
    let timer;

    if (timerRunning && timeRemaining > 0) {
      timer = setInterval(() => {
        setTimeRemaining((prevTime) => prevTime - 1);
      }, 1000); // Decrease the time by 1 second every 1000 ms (1 second)
    } else if (timeRemaining === 0) {
      clearInterval(timer);
      alert("Time’s up! Your mobile usage time is over.");
    }

    return () => clearInterval(timer); // Clean up the timer when component unmounts
  }, [timeRemaining, timerRunning]);

  // Format the time remaining into hours:minutes:seconds
  const formatTime = (timeInSeconds) => {
    const hours = Math.floor(timeInSeconds / 3600);
    const minutes = Math.floor((timeInSeconds % 3600) / 60);
    const seconds = timeInSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Restricted apps (No icons, just names)
  const restrictedApps = ['YouTube', 'Instagram', 'Facebook', 'Snapchat', 'TikTok'];

  return (
    <View style={styles.container}>
      {/* Profile Section */}
      <View style={styles.profileBox}>
        <Image source={profilePic} style={styles.profilePic} />
        <Text style={styles.greetingText}>Good Morning, [Child's Name]!</Text>
      </View>

      {/* Mobile Usage Limit Section */}
      <View style={styles.usageLimitBox}>
        <Text style={styles.usageLimitText}>Mobile Usage Time Remaining:</Text>
        <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
        <View style={styles.timelineContainer}>
          <View
            style={{
              ...styles.timeline,
              width: `${(timeRemaining / 7200) * 100}%`, // Dynamic width based on time remaining
            }}
          />
        </View>
      </View>

      {/* Restricted Apps Section */}
      <View style={styles.restrictedAppsBox}>
        <Text style={styles.restrictedAppsTitle}>Restricted Apps:</Text>
        <View style={styles.restrictedAppsContainer}>
          {restrictedApps.map((app, index) => (
            <View key={index} style={styles.appBox}>
              <Text style={styles.appText}>{app}</Text>
            </View>
          ))}
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('RestrictedAppsDetails')}>
          <Text style={styles.viewDetailsText}>View Details ></Text>
        </TouchableOpacity>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('KidsHomeScreen')}>
          <Icon name="home" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('KidsDashboard')}>
          <Icon name="dashboard" size={30} color="white" />
        </TouchableOpacity>
        
        {/* Notification Icon with Transparent Background and Red Icon */}
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('AlertParents')}>
          <Icon name="notifications" size={30} color="red" style={styles.notificationIcon} />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('KidsLogHistory')}>
          <Icon name="history" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('KidsSettings')}>
          <Icon name="settings" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 20,
  },
  profileBox: {
    backgroundColor: '#FFA726', // Light orange color
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  profilePic: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  greetingText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  usageLimitBox: {
    backgroundColor: '#9C27B0', // Violet color for usage time section
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  usageLimitText: {
    fontSize: 20,
    color: 'white',
  },
  timerText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 10,
  },
  timelineContainer: {
    width: '100%',
    height: 10,
    backgroundColor: '#ddd',
    borderRadius: 5,
    marginTop: 15,
  },
  timeline: {
    height: '100%',
    backgroundColor: 'green',
    borderRadius: 5,
  },
  restrictedAppsBox: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
  },
  restrictedAppsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  restrictedAppsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    marginBottom: 15,
  },
  appBox: {
    backgroundColor: '#FFEB3B',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  appText: {
    fontSize: 16,
    color: '#333',
  },
  viewDetailsText: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
  },
  navButton: {
    backgroundColor: 'orange', // Changed the button color to orange
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '18%',
    justifyContent: 'center',
  },
  notificationIcon: {
    backgroundColor: 'transparent',  // Make background transparent
    padding: 5, // Add some padding around the icon to make it look more clear
    borderRadius: 50, // Circular icon shape
  },
});
