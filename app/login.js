import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Title, Text, Card } from 'react-native-paper';
import { useRouter } from 'expo-router';

// Temporary mock data
const mockUsers = [
  { user_id: 1, user_name: 'John Doe', user_email: 'john@example.com', user_password: 'password' }
];

export default function LoginScreen() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleLogin = () => {
    const user = mockUsers.find(u => 
      u.user_email === formData.email && u.user_password === formData.password
    );

    if (user) {
      // For now, just redirect without context
      router.replace('/(tabs)');
    } else {
      Alert.alert('Error', 'Invalid email or password');
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Habit & Mood Journal</Title>
          <Text style={styles.subtitle}>Sign in to your account</Text>
          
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
          
          <Button 
            mode="contained" 
            onPress={handleLogin}
            style={styles.button}
            disabled={!formData.email || !formData.password}
          >
            Sign In
          </Button>
          
          <Button 
            mode="text" 
            onPress={() => router.push('/register')}
            style={styles.linkButton}
          >
            Don't have an account? Sign up
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  card: {
    elevation: 8,
    padding: 8,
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