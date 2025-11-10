import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';
import { Card, Title, Paragraph, Button, TextInput, Modal, Portal, Text, Chip } from 'react-native-paper';
import { useAppState } from '../../components/context/AppStateContext';
import { format } from 'date-fns';
import { useRouter } from 'expo-router';

export default function JournalScreen() {
  const { state, dispatch } = useAppState();
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [editingEntry, setEditingEntry] = useState(null);
  const [formData, setFormData] = useState({
    content: '',
    selectedTags: []
  });

  const handleAddEntry = () => {
    if (!formData.content.trim()) {
      Alert.alert('Error', 'Please write something in your journal');
      return;
    }

    const newEntry = {
      journal_entries_id: Date.now(),
      user_id: state.user.user_id,
      content: formData.content,
      created_at: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
      tags: formData.selectedTags
    };

    if (editingEntry) {
      dispatch({ type: 'UPDATE_JOURNAL_ENTRY', payload: { ...editingEntry, ...newEntry } });
    } else {
      dispatch({ type: 'ADD_JOURNAL_ENTRY', payload: newEntry });
    }

    setFormData({ content: '', selectedTags: [] });
    setEditingEntry(null);
    setModalVisible(false);
  };

  const handleEditEntry = (entry) => {
    setEditingEntry(entry);
    setFormData({
      content: entry.content,
      selectedTags: entry.tags || []
    });
    setModalVisible(true);
  };

  const handleDeleteEntry = (entryId) => {
    Alert.alert(
      'Delete Journal Entry',
      'Are you sure you want to delete this entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => dispatch({ type: 'DELETE_JOURNAL_ENTRY', payload: entryId })
        }
      ]
    );
  };

  const toggleTag = (tagId) => {
    setFormData(prev => ({
      ...prev,
      selectedTags: prev.selectedTags.includes(tagId)
        ? prev.selectedTags.filter(id => id !== tagId)
        : [...prev.selectedTags, tagId]
    }));
  };

  const getTagName = (tagId) => {
    return state.tags.find(t => t.tag_id === tagId)?.tag_name;
  };

  return (
    <View style={styles.container}>
      <ScrollView>
        <View style={styles.header}>
          <Title style={styles.title}>Journal Entries</Title>
          <Button 
            mode="contained" 
            onPress={() => setModalVisible(true)}
            style={styles.addButton}
          >
            New Entry
          </Button>
        </View>

        {state.journalEntries.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Card.Content>
              <Text style={styles.emptyText}>
                No journal entries yet. Start writing to reflect on your day!
              </Text>
            </Card.Content>
          </Card>
        ) : (
          state.journalEntries.map(entry => (
            <Card key={entry.journal_entries_id} style={styles.entryCard}>
              <Card.Content>
                <Paragraph style={styles.entryContent}>{entry.content}</Paragraph>
                
                {entry.tags && entry.tags.length > 0 && (
                  <View style={styles.tagsContainer}>
                    {entry.tags.map(tagId => (
                      <Chip key={tagId} style={styles.tagChip} textStyle={styles.tagText}>
                        {getTagName(tagId)}
                      </Chip>
                    ))}
                  </View>
                )}
                
                <Text style={styles.entryDate}>{entry.created_at}</Text>
                
                <View style={styles.buttonGroup}>
                  <Button 
                    mode="outlined"
                    onPress={() => handleEditEntry(entry)}
                    style={styles.actionButton}
                  >
                    Edit
                  </Button>
                  <Button 
                    mode="outlined"
                    onPress={() => handleDeleteEntry(entry.journal_entries_id)}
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
            setEditingEntry(null);
            setFormData({ content: '', selectedTags: [] });
          }}
          contentContainerStyle={styles.modal}
        >
          <ScrollView>
            <Title style={styles.modalTitle}>
              {editingEntry ? 'Edit Journal Entry' : 'New Journal Entry'}
            </Title>
            
            <TextInput
              label="What's on your mind?"
              value={formData.content}
              onChangeText={text => setFormData({ ...formData, content: text })}
              multiline
              numberOfLines={8}
              style={styles.textArea}
              mode="outlined"
            />

            <Text style={styles.tagsTitle}>Tags</Text>
            <View style={styles.tagsContainer}>
              {state.tags.map(tag => (
                <Chip
                  key={tag.tag_id}
                  selected={formData.selectedTags.includes(tag.tag_id)}
                  onPress={() => toggleTag(tag.tag_id)}
                  style={styles.tagChip}
                >
                  {tag.tag_name}
                </Chip>
              ))}
            </View>

            <Button 
              mode="contained" 
              onPress={handleAddEntry}
              style={styles.modalButton}
            >
              {editingEntry ? 'Update Entry' : 'Save Entry'}
            </Button>
          </ScrollView>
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
  entryCard: {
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
  entryContent: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 8,
  },
  entryDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  tagChip: {
    margin: 2,
    marginRight: 4,
  },
  tagText: {
    fontSize: 12,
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
    maxHeight: '80%',
  },
  modalTitle: {
    marginBottom: 16,
  },
  textArea: {
    marginBottom: 16,
    minHeight: 150,
    textAlignVertical: 'top',
  },
  tagsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalButton: {
    marginTop: 10,
    marginBottom: 10,
  },
});