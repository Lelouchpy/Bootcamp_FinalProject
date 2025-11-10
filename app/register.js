import React, { useState } from 'react';
import { View, StyleSheet, Alert, ScrollView } from 'react-native';
import { TextInput, Button, Title, Text, Card } from 'react-native-paper';
import { useAppState } from '../components/context/AppStateContext';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
  const { state, dispatch } = useAppState();
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleRegister = () => {
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }

    const userExists = state.users.some(u => u.user_email === formData.email);
    if (userExists) {
      Alert.alert('Error', 'User with this email already exists');
      return;
    }

    const newUser = {
      user_id: Date.now(),
      user_name: formData.name,
      user_email: formData.email,
      user_password: formData.password
    };

    dispatch({ type: 'LOGIN', payload: newUser });
    Alert.alert('Success', 'Account created successfully!');
    // Redirect to tabs after registration
    router.replace('/(tabs)');
  };

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Create Account</Title>
          <Text style={styles.subtitle}>Join Habit & Mood Journal</Text>
          
          <TextInput
            label="Full Name"
            value={formData.name}
            onChangeText={text => setFormData({ ...formData, name: text })}
            style={styles.input}
            mode="outlined"
          />
          
          <TextInput
            label="Email"
            value={formData.email}
            onChangeText={text => setFormData({ ...formData, email: text })}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            mode="outlined"
          />
          
          <TextInput
            label="Password"
            value={formData.password}
            onChangeText={text => setFormData({ ...formData, password: text })}
            secureTextEntry
            style={styles.input}
            mode="outlined"
          />
          
          <TextInput
            label="Confirm Password"
            value={formData.confirmPassword}
            onChangeText={text => setFormData({ ...formData, confirmPassword: text })}
            secureTextEntry
            style={styles.input}
            mode="outlined"
          />
          
          <Button 
            mode="contained" 
            onPress={handleRegister}
            style={styles.button}
            disabled={!formData.name || !formData.email || !formData.password || !formData.confirmPassword}
          >
            Create Account
          </Button>
          
          <Button 
            mode="text" 
            onPress={() => router.push('/login')}
            style={styles.linkButton}
          >
            Already have an account? Sign in
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  card: {
    elevation: 8,
    padding: 8,
    marginTop: 20,
  },
  title: {
    textAlign: 'center',
    fontSize: 28,
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 24,
    color: '#666',
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
    paddingVertical: 8,
  },
  linkButton: {
    marginTop: 16,
  },
});