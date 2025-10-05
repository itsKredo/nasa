import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

const GrownUpHistoryScreen = () => {
  // Sample emotional data (you can replace this with real data)
  const [emotionHistory, setEmotionHistory] = useState([
    { id: '1', emotion: 'Happy', timestamp: '2025-02-01 14:30' },
    { id: '2', emotion: 'Sad', timestamp: '2025-02-02 10:15' },
    { id: '3', emotion: 'Angry', timestamp: '2025-02-03 12:00' },
    { id: '4', emotion: 'Calm', timestamp: '2025-02-04 09:45' },
  ]);

  useEffect(() => {
    // Here you can fetch the actual data from an API or database
    // For now, we use static data
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Emotion History</Text>

      {/* List of Emotion History */}
      <FlatList
        data={emotionHistory}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.historyItem}>
            <Text style={styles.historyText}>Emotion: {item.emotion}</Text>
            <Text style={styles.historyText}>Time: {item.timestamp}</Text>
          </View>
        )}
      />

      {/* Button to simulate adding new emotion data (For demonstration) */}
      <TouchableOpacity style={styles.addButton} onPress={() => alert('Add new emotion data')}>
        <Text style={styles.buttonText}>Add Emotion Data</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  historyItem: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  historyText: {
    fontSize: 16,
    color: '#333',
  },
  addButton: {
    backgroundColor: '#FF4500',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default GrownUpHistoryScreen;
