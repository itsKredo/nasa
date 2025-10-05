import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function SwitchProfileScreen({ navigation, route }) {
  const { setChildProfile } = route.params;

  const childrenProfiles = ['Child 1', 'Child 2', 'Child 3']; // Example children profiles

  const handleProfileSwitch = (childName) => {
    setChildProfile(childName); // Set the selected child profile
    navigation.goBack(); // Go back to the previous screen (ParentsHomeScreen)
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Switch Child Profile</Text>
      <View style={styles.profilesContainer}>
        {childrenProfiles.map((child, index) => (
          <TouchableOpacity
            key={index}
            style={styles.profileCard}
            onPress={() => handleProfileSwitch(child)}
          >
            <Text style={styles.profileText}>{child}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7f7f7',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  profilesContainer: {
    width: '100%',
  },
  profileCard: {
    backgroundColor: '#8A2BE2', // Violet color
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    alignItems: 'center',
  },
  profileText: {
    color: '#fff',
    fontSize: 18,
  },
});
