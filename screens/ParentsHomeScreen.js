import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image, BackHandler, Alert } from 'react-native';

export default function ParentsHomeScreen({ navigation }) {
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [backPressed, setBackPressed] = useState(0);
  const [childProfile, setChildProfile] = useState('Child 1'); // Default child profile

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      const day = now.getDate();
      const month = now.getMonth() + 1; // January is 0!
      const year = now.getFullYear();

      setCurrentTime(`${hours}:${minutes}:${seconds}`);
      setCurrentDate(`${day}/${month}/${year}`);

      if (hours < 12) {
        setWelcomeMessage('Good Morning');
      } else if (hours < 18) {
        setWelcomeMessage('Good Afternoon');
      } else {
        setWelcomeMessage('Good Evening');
      }
    }, 1000);

    // Handling Android back button
    const backAction = () => {
      if (backPressed >= 1) {
        Alert.alert(
          'Confirm Logout',
          'Are you sure you want to log out?',
          [
            { text: 'Cancel', onPress: () => setBackPressed(0) },
            { text: 'Logout', onPress: () => navigation.navigate('Login') },
          ],
          { cancelable: false }
        );
        return true;
      } else {
        setBackPressed(backPressed + 1);
        Alert.alert('Press back again to log out');
        return true; // Disable default back action
      }
    };

    BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', backAction);
      clearInterval(interval); // Cleanup the interval on unmount
    };
  }, [backPressed, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        {/* Switch Profile Icon */}
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate('SwitchProfile', { setChildProfile })}>
          <Image source={require('../assets/switch icon.png')} style={styles.icon} />
        </TouchableOpacity>

        {/* Profile Icon */}
        <TouchableOpacity
          style={styles.iconContainer}
          onPress={() => navigation.navigate('ParentsProfile')}>
          <Image source={require('../assets/profile icon.png')} style={styles.icon} />
        </TouchableOpacity>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.welcomeMessage}>{`${welcomeMessage}, ${childProfile}`}</Text>
        <Text style={styles.date}>{currentDate}</Text>
        <Text style={styles.time}>{currentTime}</Text>
      </View>

      {/* Cards for different functionalities */}
      <View style={styles.cardsContainer}>
        <View style={styles.row}>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ParentsDashboard')}>
            <Image source={require('../assets/emotion icon.png')} style={styles.cardIcon} />
            <Text style={styles.cardText}>Monitor Kids' Emotion</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ParentsDashboard')}>
            <Image source={require('../assets/screentime icon.png')} style={styles.cardIcon} />
            <Text style={styles.cardText}>Screen Time</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ParentsSettings')}>
            <Image source={require('../assets/resriction icon.png')} style={styles.cardIcon} />
            <Text style={styles.cardText}>App Restrictions</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ParentsDashboard')}>
            <Image source={require('../assets/alert icon.png')} style={styles.cardIcon} />
            <Text style={styles.cardText}>Alert System</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Icons at the bottom */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navIcon} onPress={() => navigation.navigate('ParentsHome')}>
          <View style={styles.navBox}>
            <Image source={require('../assets/home icon.png')} style={[styles.icon, { tintColor: 'grey' }]} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navIcon} onPress={() => navigation.navigate('ParentsDashboard')}>
          <View style={styles.navBox}>
            <Image source={require('../assets/dashboard icon.png')} style={styles.icon} />
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navIcon} onPress={() => navigation.navigate('ParentsSettings')}>
          <View style={styles.navBox}>
            <Image source={require('../assets/settings icon.png')} style={styles.icon} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  iconContainer: {
    alignItems: 'center',
  },
  icon: {
    width: 30,
    height: 30,
  },
  infoBox: {
    backgroundColor: '#8A2BE2', // Violet color
    width: '100%',
    padding: 20,
    borderRadius: 10,
    marginBottom: 30,
    alignItems: 'center',
  },
  welcomeMessage: {
    fontSize: 24,
    color: '#fff',
    marginBottom: 10,
  },
  date: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 10,
  },
  time: {
    fontSize: 16,
    color: '#fff',
  },
  cardsContainer: {
    width: '100%',
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFA500', // Yellowish-orange color
    width: '48%',
    padding: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    alignItems: 'center',
  },
  cardIcon: {
    width: 40,
    height: 40,
    marginBottom: 10,
  },
  cardText: {
    fontSize: 16,
    color: '#333',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    position: 'absolute',
    bottom: 20,
  },
  navIcon: {
    alignItems: 'center',
  },
  navBox: {
    backgroundColor: '#FFA500', // Orange background
    width: 50,
    height: 50,
    borderRadius: 25, // Circular box
    justifyContent: 'center',
    alignItems: 'center',
    padding: 5,
  },
});
