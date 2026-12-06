import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';

const EMOJI_OPTIONS = ['🎯', '📚', '🍔', '💪', '🎮', '🧹', '🛒', '💸'];

export default function EditScreen({ route, navigation, tasks, setTasks }) {
  const { task } = route.params;
  const [description, setDescription] = useState(task.description);
  const [selectedEmoji, setSelectedEmoji] = useState(task.emoji || '🎯');
  const [completed, setCompleted] = useState(task.completed);

  const handleUpdate = () => {
    if (!description.trim()) {
      Alert.alert('🙈 Oops!', 'Quest description cannot be empty!');
      return;
    }

    const updatedTasks = tasks.map((item) =>
      item.id === task.id
        ? { ...item, emoji: selectedEmoji, description: description.trim(), completed }
        : item
    );

    setTasks(updatedTasks);
    navigation.goBack();
  };

  const handleDelete = () => {
    Alert.alert('🗑️ Drop Quest?', `Remove "${task.description}" from your board?`, [
      { text: 'Keep It', style: 'cancel' },
      {
        text: 'Yes, Drop It!',
        style: 'destructive',
        onPress: () => {
          setTasks(tasks.filter((item) => item.id !== task.id));
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Change Vibe Icon:</Text>
      <View style={styles.emojiRow}>
        {EMOJI_OPTIONS.map((emoji) => (
          <TouchableOpacity
            key={emoji}
            style={[
              styles.emojiChoice,
              selectedEmoji === emoji && styles.emojiChoiceSelected,
            ]}
            onPress={() => setSelectedEmoji(emoji)}
          >
            <Text style={styles.emojiChoiceText}>{emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Edit Quest Name:</Text>
      <TextInput
        style={styles.input}
        value={description}
        onChangeText={setDescription}
      />

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>
          {completed ? '🎉 Quest Completed!' : '🔥 Still In Progress'}
        </Text>
        <Switch
          value={completed}
          onValueChange={setCompleted}
          trackColor={{ false: '#D1D5DB', true: '#A7F3D0' }}
          thumbColor={completed ? '#10B981' : '#F59E0B'}
        />
      </View>

      <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
        <Text style={styles.buttonText}>💾 SAVE CHANGES</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>🗑️ DELETE QUEST</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF9E7',
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
    marginBottom: 8,
  },
  emojiRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  emojiChoice: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  emojiChoiceSelected: {
    backgroundColor: '#DDD6FE',
    transform: [{ scale: 1.08 }],
  },
  emojiChoiceText: {
    fontSize: 22,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#1F2937',
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 20,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#1F2937',
    marginBottom: 24,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '800',
    color: '#1F2937',
  },
  updateButton: {
    backgroundColor: '#10B981',
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#1F2937',
    alignItems: 'center',
    marginBottom: 12,
  },
  deleteButton: {
    backgroundColor: '#FCA5A5',
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#1F2937',
    alignItems: 'center',
  },
  buttonText: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: '900',
  },
  deleteText: {
    color: '#7F1D1D',
    fontSize: 16,
    fontWeight: '900',
  },
});