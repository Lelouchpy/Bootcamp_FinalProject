import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, Modal, Portal, Text } from 'react-native-paper';
import { useAppState } from '../../components/context/AppStateContext';
import { format } from 'date-fns';

export default function HabitsScreen() {
  const { state, dispatch } = useAppState();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [formData, setFormData] = useState({
    habit_name: '',
    habit_type_id: ''
  });

  // Check if context is working
  console.log('Habits state:', state.habits);

  const handleAddHabit = () => {
    if (!formData.habit_name || !formData.habit_type_id) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    const newHabit = {
      habits_id: Date.now(),
      user_id: state.user?.user_id || 1,
      habit_type_id: parseInt(formData.habit_type_id),
      habit_name: formData.habit_name,
      logs: []
    };

    if (editingHabit) {
      dispatch({ type: 'UPDATE_HABIT', payload: { ...editingHabit, ...formData } });
    } else {
      dispatch({ type: 'ADD_HABIT', payload: newHabit });
    }

    setFormData({ habit_name: '', habit_type_id: '' });
    setEditingHabit(null);
    setModalVisible(false);
    Alert.alert('Success', editingHabit ? 'Habit updated!' : 'Habit added!');
  };

  const handleDeleteHabit = (habitId) => {
    Alert.alert(
      'Delete Habit',
      'Are you sure you want to delete this habit?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            dispatch({ type: 'DELETE_HABIT', payload: habitId });
            Alert.alert('Success', 'Habit deleted!');
          }
        }
      ]
    );
  };

  const handleLogHabit = (habitId) => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const habit = state.habits.find(h => h.habits_id === habitId);
    
    const hasLoggedToday = habit.logs?.some(log => log.log_date === today);
    
    if (hasLoggedToday) {
      Alert.alert('Already Logged', 'You have already logged this habit today.');
      return;
    }

    const updatedHabit = {
      ...habit,
      logs: [...(habit.logs || []), { habit_logs_id: Date.now(), log_date: today }]
    };

    dispatch({ type: 'UPDATE_HABIT', payload: updatedHabit });
    Alert.alert('Success', 'Habit logged for today!');
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Title style={styles.title}>My Habits</Title>
          <Button 
            mode="contained" 
            onPress={() => setModalVisible(true)}
            style={styles.addButton}
          >
            Add Habit
          </Button>
        </View>

        {state.habits.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyText}>No habits yet. Add your first habit to start tracking!</Text>
            </Card.Content>
          </Card>
        ) : (
          state.habits.map(habit => {
            const habitType = state.habitTypes.find(t => t.habit_type_id === habit.habit_type_id);
            const today = format(new Date(), 'yyyy-MM-dd');
            const isLoggedToday = habit.logs?.some(log => log.log_date === today);

            return (
              <Card key={habit.habits_id} style={styles.habitCard}>
                <Card.Content>
                  <Title>{habit.habit_name}</Title>
                  <Paragraph>Type: {habitType?.type_name}</Paragraph>
                  <Paragraph>Logged Today: {isLoggedToday ? '✅ Yes' : '❌ No'}</Paragraph>
                  <Paragraph>Total Logs: {habit.logs?.length || 0}</Paragraph>
                  
                  <View style={styles.buttonGroup}>
                    <Button 
                      mode={isLoggedToday ? "outlined" : "contained"}
                      onPress={() => handleLogHabit(habit.habits_id)}
                      disabled={isLoggedToday}
                      style={styles.actionButton}
                    >
                      {isLoggedToday ? 'Logged' : 'Log Today'}
                    </Button>
                    <Button 
                      mode="outlined"
                      onPress={() => {
                        setEditingHabit(habit);
                        setFormData({
                          habit_name: habit.habit_name,
                          habit_type_id: habit.habit_type_id.toString()
                        });
                        setModalVisible(true);
                      }}
                      style={styles.actionButton}
                    >
                      Edit
                    </Button>
                    <Button 
                      mode="outlined"
                      onPress={() => handleDeleteHabit(habit.habits_id)}
                      style={styles.actionButton}
                    >
                      Delete
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            );
          })
        )}
      </ScrollView>

      <Portal>
        <Modal
          visible={modalVisible}
          onDismiss={() => {
            setModalVisible(false);
            setEditingHabit(null);
            setFormData({ habit_name: '', habit_type_id: '' });
          }}
          contentContainerStyle={styles.modal}
        >
          <Title>{editingHabit ? 'Edit Habit' : 'Add New Habit'}</Title>
          
          <TextInput
            label="Habit Name"
            value={formData.habit_name}
            onChangeText={text => setFormData({ ...formData, habit_name: text })}
            style={styles.input}
            mode="outlined"
          />

          <Text style={styles.typeLabel}>Habit Type</Text>
          <View style={styles.typeContainer}>
            {state.habitTypes.map(type => (
              <Button
                key={type.habit_type_id}
                mode={formData.habit_type_id === type.habit_type_id.toString() ? "contained" : "outlined"}
                onPress={() => setFormData({ ...formData, habit_type_id: type.habit_type_id.toString() })}
                style={styles.typeButton}
              >
                {type.type_name}
              </Button>
            ))}
          </View>

          <Button 
            mode="contained" 
            onPress={handleAddHabit}
            style={styles.modalButton}
          >
            {editingHabit ? 'Update Habit' : 'Add Habit'}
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
  habitCard: {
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
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 2,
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
  typeLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  typeContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  typeButton: {
    margin: 2,
  },
  modalButton: {
    marginTop: 10,
  },
});