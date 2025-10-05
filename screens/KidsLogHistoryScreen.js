import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons'; // For icons

export default function KidsLogHistoryScreen({ navigation }) {
  // Sample logs (for now we are assuming the logs are already present, you can integrate this with actual data)
  const [logs, setLogs] = useState([
    { emotion: '😊', date: '2025-02-03', time: '12:30:15' },
    { emotion: '😢', date: '2025-02-02', time: '14:45:00' },
    { emotion: '😆', date: '2025-02-01', time: '09:20:35' },
    // Add more logs as needed
  ]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.icon}>
          <Icon name="arrow-back" size={30} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Emotion Log History</Text>
      </View>

      <ScrollView style={styles.scrollView}>
        {logs.length > 0 ? (
          logs.map((log, index) => (
            <View key={index} style={styles.logItem}>
              <Text style={styles.logText}>Emotion: {log.emotion}</Text>
              <Text style={styles.logText}>Date: {log.date}</Text>
              <Text style={styles.logText}>Time: {log.time}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.noLogsText}>No logs available yet!</Text>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomButtonsContainer}>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={() => navigation.navigate('KidsHomeScreen')}
        >
          <Icon name="home" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={() => navigation.navigate('KidsDashboard')}
        >
          <Icon name="dashboard" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={() => navigation.navigate('KidsLogHistory')}
        >
          <Icon name="history" size={30} color="white" />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.bottomButton}
          onPress={() => navigation.navigate('KidsSettings')}
        >
          <Icon name="settings" size={30} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f8f8f8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 20,
  },
  icon: {
    padding: 10,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginLeft: 20,
  },
  scrollView: {
    flex: 1,
  },
  logItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  logText: {
    fontSize: 16,
    marginBottom: 5,
  },
  noLogsText: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 50,
    color: 'gray',
  },
  bottomButtonsContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    padding: 10,
  },
  bottomButton: {
    backgroundColor: 'orange', // Changed the button color to orange
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    width: '22%',
    justifyContent: 'center',
  },
});
