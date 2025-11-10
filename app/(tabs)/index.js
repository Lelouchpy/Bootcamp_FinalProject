import { View, ScrollView, StyleSheet } from 'react-native';
import { Card, Title, Paragraph, Button, Text } from 'react-native-paper';
import { Link } from 'expo-router';

export default function DashboardScreen() {
  return (
    <ScrollView style={styles.container}>
      <Title style={styles.title}>Dashboard</Title>
      
      <Card style={styles.card}>
        <Card.Content>
          <Title>Today's Mood</Title>
          <Paragraph>No mood logged today</Paragraph>
          <Link href="/mood" asChild>
            <Button mode="contained" style={styles.button}>
              Log Mood
            </Button>
          </Link>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Today's Habits</Title>
          <Paragraph>0 habits completed</Paragraph>
          <Link href="/habits" asChild>
            <Button mode="outlined" style={styles.button}>
              View All Habits
            </Button>
          </Link>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Recent Journal Entries</Title>
          <Paragraph>No journal entries yet</Paragraph>
          <Link href="/journal" asChild>
            <Button mode="outlined" style={styles.button}>
              Write Journal
            </Button>
          </Link>
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Title>Upcoming Reminders</Title>
          <Paragraph>No reminders</Paragraph>
          <Link href="/reminders" asChild>
            <Button mode="outlined" style={styles.button}>
              Manage Reminders
            </Button>
          </Link>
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
  button: {
    marginTop: 10,
  },
});