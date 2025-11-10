import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, Modal, Portal, Text } from 'react-native-paper';
import { useAppState } from '../../components/context/AppStateContext';
import { useRouter } from 'expo-router';

export default function RemindersScreen() {
  const { state, dispatch } = useAppState();
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [formData, setFormData] = useState({
    reminder_text: '',
    reminder_date: ''
  });

  const handleAddReminder = () => {
    if (!formData.reminder_text.trim()) {
      Alert.alert('Error', 'Please enter reminder text');
      return;
    }

    if (!formData.reminder_date) {
      Alert.alert('Error', 'Please select a date and time');
      return;
    }

    const newReminder = {
      reminders_id: Date.now(),
      user_id: state.user.user_id,
      reminder_text: formData.reminder_text,
      reminder_date: formData.reminder_date
    };

    if (editingReminder) {
      dispatch({ type: 'UPDATE_REMINDER', payload: { ...editingReminder, ...newReminder } });
    } else {
      dispatch({ type: 'ADD_REMINDER', payload: newReminder });
    }

    setFormData({ reminder_text: '', reminder_date: '' });
    setEditingReminder(null);
    setModalVisible(false);
  };

  const handleEditReminder = (reminder) => {
    setEditingReminder(reminder);
    setFormData({
      reminder_text: reminder.reminder_text,
      reminder_date: reminder.reminder_date
    });
    setModalVisible(true);
  };

  const handleDeleteReminder = (reminderId) => {
    Alert.alert(
      'Delete Reminder',
      'Are you sure you want to delete this reminder?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => dispatch({ type: 'DELETE_REMINDER', payload: reminderId })
        }
      ]
    );
  };

  const showDateTimePicker = () => {
    // For now, we'll use a simple text input for date/time
    // In a real app, you'd use @react-native-community/datetimepicker
    Alert.prompt(
      'Set Date & Time',
      'Enter date and time (e.g., 2024-01-15 14:30)',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'OK',
          onPress: (datetime) => setFormData({ ...formData, reminder_date: datetime })
        }
      ],
      'plain-text',
      formData.reminder_date
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Title style={styles.title}>Reminders</Title>
          <Button 
            mode="contained" 
            onPress={() => setModalVisible(true)}
            style={styles.addButton}
          >
            Add Reminder
          </Button>
        </View>

        {state.reminders.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyText}>
                No reminders yet. Add reminders to stay organized!
              </Text>
            </Card.Content>
          </Card>
        ) : (
          state.reminders.map(reminder => (
            <Card key={reminder.reminders_id} style={styles.reminderCard}>
              <Card.Content>
                <Paragraph style={styles.reminderText}>{reminder.reminder_text}</Paragraph>
                <Text style={styles.reminderDate}>{reminder.reminder_date}</Text>
                
                <View style={styles.buttonGroup}>
                  <Button 
                    mode="outlined"
                    onPress={() => handleEditReminder(reminder)}
                    style={styles.actionButton}
                  >
                    Edit
                  </Button>
                  <Button 
                    mode="outlined"
                    onPress={() => handleDeleteReminder(reminder.reminders_id)}
                    style={styles.actionButton}
                  >
                    Delete
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => {
            setModalVisible(false);
            setEditingReminder(null);
            setFormData({ reminder_text: '', reminder_date: '' });
          }}
          contentContainerStyle={styles.modal}
        >
          <Title>{editingReminder ? 'Edit Reminder' : 'Add New Reminder'}</Title>
          
          <TextInput
            label="Reminder Text"
            value={formData.reminder_text}
            onChangeText={text => setFormData({ ...formData, reminder_text: text })}
            style={styles.input}
            mode="outlined"
          />

          <Button 
            mode="outlined"
            onPress={showDateTimePicker}
            style={styles.dateButton}
          >
            {formData.reminder_date ? `Date: ${formData.reminder_date}` : 'Select Date & Time'}
          </Button>

          <Button 
            mode="contained" 
            onPress={handleAddReminder}
            style={styles.modalButton}
          >
            {editingReminder ? 'Update Reminder' : 'Add Reminder'}
          </Button>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f8f9fa',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  addButton: {
    marginLeft: 10,
  },
  reminderCard: {
    marginBottom: 12,
    elevation: 2,
  },
  emptyCard: {
    marginTop: 20,
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
  },
  reminderText: {
    fontSize: 16,
    marginBottom: 4,
    fontWeight: '500',
  },
  reminderDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    marginLeft: 8,
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 8,
  },
  input: {
    marginBottom: 12,
  },
  dateButton: {
    marginBottom: 12,
  },
  modalButton: {
    marginTop: 10,
  },
});