import React, { createContext, useContext, useReducer } from 'react';

// Mock data
const mockUsers = [
  { user_id: 1, user_name: 'John Doe', user_email: 'john@example.com', user_password: 'password' }
];

const mockHabitTypes = [
  { habit_type_id: 1, type_name: 'Health & Fitness' },
  { habit_type_id: 2, type_name: 'Productivity' },
  { habit_type_id: 3, type_name: 'Mindfulness' }
];

const mockMoods = [
  { mood_id: 1, mood_name: '😊 Happy' },
  { mood_id: 2, mood_name: '😢 Sad' },
  { mood_id: 3, mood_name: '😴 Tired' },
  { mood_id: 4, mood_name: '😤 Stressed' },
  { mood_id: 5, mood_name: '😌 Calm' }
];

const initialState = {
  user: null,
  users: mockUsers,
  habits: [],
  habitTypes: mockHabitTypes,
  moodEntries: [],
  moods: mockMoods,
  journalEntries: [],
  reminders: [],
  tags: [
    { tag_id: 1, tag_name: 'Work' },
    { tag_id: 2, tag_name: 'Personal' },
    { tag_id: 3, tag_name: 'Goals' }
  ],
  entryTags: []
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload };
    case 'LOGOUT':
      return { ...state, user: null };
    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, action.payload] };
    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map(h => h.habits_id === action.payload.habits_id ? action.payload : h)
      };
    case 'DELETE_HABIT':
      return {
        ...state,
        habits: state.habits.filter(h => h.habits_id !== action.payload)
      };
    case 'ADD_MOOD_ENTRY':
      return { ...state, moodEntries: [...state.moodEntries, action.payload] };
    case 'ADD_JOURNAL_ENTRY':
      return { ...state, journalEntries: [...state.journalEntries, action.payload] };
    case 'UPDATE_JOURNAL_ENTRY':
      return {
        ...state,
        journalEntries: state.journalEntries.map(j => 
          j.journal_entries_id === action.payload.journal_entries_id ? action.payload : j
        )
      };
    case 'DELETE_JOURNAL_ENTRY':
      return {
        ...state,
        journalEntries: state.journalEntries.filter(j => j.journal_entries_id !== action.payload)
      };
    case 'ADD_REMINDER':
      return { ...state, reminders: [...state.reminders, action.payload] };
    case 'UPDATE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.map(r => 
          r.reminders_id === action.payload.reminders_id ? action.payload : r
        )
      };
    case 'DELETE_REMINDER':
      return {
        ...state,
        reminders: state.reminders.filter(r => r.reminders_id !== action.payload)
      };
    default:
      return state;
  }
}

const AppStateContext = createContext();

export function AppStateProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return context;
}