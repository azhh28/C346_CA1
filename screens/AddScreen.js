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

export default function AddScreen({ navigation, tasks, setTasks }) {
  const [description, setDescription] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🎯');
  const [completed, setCompleted] = useState(false);

  const handleSave = () => {
    if (!description.trim()) {
      Alert.alert('🙈 Oops!', 'Give your quest a name first!');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      emoji: selectedEmoji,
      description: description.trim(),
      completed: completed,
    };

    setTasks([...tasks, newTask]);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>1. Pick a Vibe Icon:</Text>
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

      <Text style={styles.label}>2. What's the Quest?</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Finish C346 Video Demo!"
        value={description}
        onChangeText={setDescription}
      />

      <View style={styles.switchRow}>
        <Text style={styles.switchLabel}>
          {completed ? '🎉 Already Done!' : '🔥 Still To-Do'}
        </Text>
        <Switch
          value={completed}
          onValueChange={setCompleted}
          trackColor={{ false: '#D1D5DB', true: '#A7F3D0' }}
          thumbColor={completed ? '#10B981' : '#F59E0B'}
        />
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.buttonText}>🚀 LAUNCH QUEST</Text>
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
  saveButton: {
    backgroundColor: '#F59E0B',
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
});