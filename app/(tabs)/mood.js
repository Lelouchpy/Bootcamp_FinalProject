import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, Text } from 'react-native-paper';
import { useAppState } from '../../components/context/AppStateContext';
import { format, parseISO } from 'date-fns';
import { useRouter } from 'expo-router';

export default function MoodScreen() {
  const { state, dispatch } = useAppState();
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState(null);

  const handleLogMood = () => {
    if (!selectedMood) {
      Alert.alert('Error', 'Please select a mood');
      return;
    }

    const today = format(new Date(), 'yyyy-MM-dd');
    
    const existingEntry = state.moodEntries.find(entry => entry.entry_date === today);
    if (existingEntry) {
      Alert.alert('Already Logged', 'You have already logged your mood today.');
      return;
    }

    const newEntry = {
      mood_entries_id: Date.now(),
      user_id: state.user.user_id,
      mood_id: selectedMood.mood_id,
      entry_date: today,
    };

    dispatch({ type: 'ADD_MOOD_ENTRY', payload: newEntry });
    Alert.alert('Success', 'Mood logged successfully!');
    setSelectedMood(null);
  };

  const getMoodHistory = () => {
    return state.moodEntries
      .sort((a, b) => new Date(b.entry_date) - new Date(a.entry_date))
      .slice(0, 7);
  };

  const today = format(new Date(), 'yyyy-MM-dd');
  const todayMood = state.moodEntries.find(entry => entry.entry_date === today);

  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>Mood Tracker</Title>

      {/* Today's Mood */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Today's Mood</Title>
          {todayMood ? (
            <View style={styles.todayMoodContainer}>
              <Text style={styles.todayMood}>
                {state.moods.find(m => m.mood_id === todayMood.mood_id)?.mood_name}
              </Text>
              <Paragraph style={styles.loggedDate}>
                Logged on: {format(parseISO(todayMood.entry_date), 'MMM dd, yyyy')}
              </Paragraph>
            </View>
          ) : (
            <Paragraph style={styles.noMoodText}>No mood logged today</Paragraph>
          )}
        </Card.Content>
      </Card>

      {/* Mood Selection */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>How are you feeling today?</Title>
          <View style={styles.moodGrid}>
            {state.moods.map(mood => (
              <Button
                key={mood.mood_id}
                mode={selectedMood?.mood_id === mood.mood_id ? "contained" : "outlined"}
                onPress={() => setSelectedMood(mood)}
                style={styles.moodButton}
                contentStyle={styles.moodButtonContent}
              >
                {mood.mood_name}
              </Button>
            ))}
          </View>
          <Button 
            mode="contained" 
            onPress={handleLogMood}
            disabled={!selectedMood || todayMood}
            style={styles.logButton}
          >
            {todayMood ? 'Already Logged Today' : 'Log Mood'}
          </Button>
        </Card.Content>
      </Card>

      {/* Mood History */}
      <Card style={styles.card}>
        <Card.Content>
          <Title>Recent Mood History</Title>
          {getMoodHistory().length > 0 ? (
            getMoodHistory().map(entry => {
              const mood = state.moods.find(m => m.mood_id === entry.mood_id);
              return (
                <View key={entry.mood_entries_id} style={styles.historyItem}>
                  <Text style={styles.moodEmoji}>{mood?.mood_name.split(' ')[0]}</Text>
                  <View style={styles.historyText}>
                    <Text style={styles.moodName}>{mood?.mood_name.split(' ').slice(1).join(' ')}</Text>
                    <Text style={styles.historyDate}>
                      {format(parseISO(entry.entry_date), 'MMM dd, yyyy')}
                    </Text>
                  </View>
                </View>
              );
            })
          ) : (
            <Paragraph style={styles.noHistoryText}>No mood history yet</Paragraph>
          )}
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    marginBottom: 16,
    elevation: 4,
  },
  todayMoodContainer: {
    alignItems: 'center',
    padding: 10,
  },
  todayMood: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 10,
  },
  loggedDate: {
    fontSize: 14,
    color: '#666',
  },
  noMoodText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    padding: 20,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  moodButton: {
    width: '48%',
    marginBottom: 8,
  },
  moodButtonContent: {
    height: 60,
  },
  logButton: {
    marginTop: 10,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  moodEmoji: {
    fontSize: 24,
    marginRight: 12,
    width: 30,
  },
  historyText: {
    flex: 1,
  },
  moodName: {
    fontSize: 16,
    fontWeight: '500',
  },
  historyDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  noHistoryText: {
    textAlign: 'center',
    color: '#666',
    padding: 20,
  },
});