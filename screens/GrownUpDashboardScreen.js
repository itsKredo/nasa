import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit'; // Importing the chart library

// A sample data for emotions over time (can be replaced with dynamic data)
const emotionData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [
    {
      data: [50, 60, 70, 80, 90], // Example of emotion values
      strokeWidth: 2,
    },
  ],
};

export default function GrownUpDashboardScreen() {
  const [stressLevel, setStressLevel] = useState(0);
  const [stressAlert, setStressAlert] = useState('');

  useEffect(() => {
    // Simulating stress level changes every 3 seconds
    const interval = setInterval(() => {
      const newStressLevel = Math.floor(Math.random() * 101); // Random stress level between 0 and 100
      setStressLevel(newStressLevel);
    }, 3000); // Update every 3 seconds

    // Clean up the interval on component unmount
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Update the stress alert message based on the stress level
    if (stressLevel >= 80) {
      setStressAlert('High Stress! Take a break.');
    } else if (stressLevel >= 50) {
      setStressAlert('Moderate Stress. Try to relax.');
    } else {
      setStressAlert('Low Stress. Keep it up!');
    }
  }, [stressLevel]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.text}>Welcome to the GrownUp Dashboard</Text>
      
      {/* Emotion Data Line Chart */}
      <Text style={styles.chartTitle}>Emotion Data Over Time</Text>
      <View style={styles.chartContainer}>
        <LineChart
          data={emotionData}
          width={350} // Width of the chart
          height={220} // Height of the chart
          chartConfig={{
            backgroundColor: '#e26a00',
            backgroundGradientFrom: '#fb8c00',
            backgroundGradientTo: '#ffa726',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: {
              borderRadius: 16,
            },
            propsForDots: {
              r: '6',
              strokeWidth: '2',
              stroke: '#ffa726',
            },
          }}
          bezier
        />
      </View>

      {/* Stress Alert Section */}
      <View style={styles.stressAlertContainer}>
        <Text style={styles.stressAlertText}>Real-time Stress Alert:</Text>
        <Text style={styles.stressLevelText}>{`Current Stress Level: ${stressLevel}%`}</Text>
        <Text style={styles.stressAlert}>{stressAlert}</Text>
      </View>

      {/* Additional Feature Section (Placeholder for future features) */}
      <View style={styles.additionalFeature}>
        <Text style={styles.additionalText}>More Features Coming Soon!</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  chartContainer: {
    marginBottom: 30,
    alignItems: 'center',
  },
  stressAlertContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#ffdddd',
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  stressAlertText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  stressLevelText: {
    fontSize: 16,
    color: '#333',
    marginVertical: 10,
  },
  stressAlert: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e74c3c',
  },
  additionalFeature: {
    marginTop: 40,
    alignItems: 'center',
  },
  additionalText: {
    fontSize: 16,
    color: 'gray',
  },
});
