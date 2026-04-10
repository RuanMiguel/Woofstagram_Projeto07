import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';


export default function InputWithLabel({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  error
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>


      <TextInput
        style={[styles.input, error && styles.inputError]}
        placeholder={placeholder}
        placeholderTextColor="#aaa"
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />


      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  label: {
    fontWeight: '600',
    marginBottom: 6,
    color: '#444',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#fafafa',
  },
  inputError: {
    borderColor: '#ff4d4d',
  },
  errorText: {
    marginTop: 5,
    color: '#ff4d4d',
    fontSize: 12,
  },
});



