import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function ParentsSettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parents Settings</Text>

      {/* Button for Link Kids Account */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Link Kids Account</Text>
      </TouchableOpacity>

      {/* Button for Device Settings */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Device Settings</Text>
      </TouchableOpacity>

      {/* Button for Screen Time Management */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Screen Time Management</Text>
      </TouchableOpacity>

      {/* Button for App and Content Control */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>App and Content Control</Text>
      </TouchableOpacity>

      {/* Button for Location and Safety */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Location and Safety</Text>
      </TouchableOpacity>

      {/* Button for Communication Monitoring */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Communication Monitoring</Text>
      </TouchableOpacity>

      {/* Button for Internet and Wifi Control */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Internet and Wifi Control</Text>
      </TouchableOpacity>

      {/* Button for Alerts and Reports */}
      <TouchableOpacity style={styles.settingButton}>
        <Text style={styles.buttonText}>Alerts and Reports</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#4CAF50',
    textAlign: 'center',
  },
  settingButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
