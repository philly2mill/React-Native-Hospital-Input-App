import React, { useState } from 'react';
import { StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { View, Text } from '@/components/Themed';

export default function HomeScreen() {
  const [inputValue, setInputValue] = useState('');

  const showAlert = () => {
    if (!inputValue.trim()) {
      Alert.alert('Missing Information', 'Please enter patient details.');
      return;
    }
    Alert.alert('Patient Input Recorded', inputValue);
  };

  return (
    <View style={styles.container}>

      {/* Header */}
      <Text style={styles.header}>🏥 Patient Input System</Text>

      {/* Card Section */}
      <View style={styles.card}>
        <Text style={styles.label}>Enter Notes:</Text>

        <TextInput
          style={styles.input}
          placeholder="e.g., Patient experiencing mild symptoms..."
          value={inputValue}
          onChangeText={setInputValue}
          placeholderTextColor="#888"
        />

        <TouchableOpacity style={styles.button} onPress={showAlert}>
          <Text style={styles.buttonText}>Save Patient Note</Text>
        </TouchableOpacity>
      </View>

      {/* Live Value Display */}
      <Text style={styles.valueText}>
        Current Entry: {inputValue || 'No notes yet'}
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef4f7',  // Soft hospital blue-gray
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 30,
    color: '#1e293b', // Dark slate
  },
  card: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
    color: '#1e293b',
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    backgroundColor: '#f8fafc',
  },
  button: {
    backgroundColor: '#0ea5e9', // Medical teal-blue
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
  valueText: {
    marginTop: 25,
    textAlign: 'center',
    fontSize: 16,
    color: '#475569',
  },
});
