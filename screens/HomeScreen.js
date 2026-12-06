import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Alert,
  TextInput,
} from 'react-native';

export default function HomeScreen({ navigation, tasks }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTasks = tasks.filter((task) =>
    task.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const handleOverallStatus = () => {
    if (totalCount === 0) {
      Alert.alert('😴 Empty Board!', 'Add some quests first to see your stats!');
      return;
    }

    const incompleteCount = totalCount - completedCount;
    const exactPercent = ((completedCount / totalCount) * 100).toFixed(1);

    let vibeCheck = '🔥 Keep going, you got this!';
    if (completedCount === totalCount) vibeCheck = '🏆 100% Legend! All quests cleared!';
    else if (completedCount === 0) vibeCheck = '☕ Time to tackle your first quest!';

    Alert.alert(
      '📊 Quest Progress Report',
      `✅ Completed: ${completedCount}\n⏳ Still To Do: ${incompleteCount}\n🎯 Completion Rate: ${exactPercent}%\n\n${vibeCheck}`
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.card,
        item.completed ? styles.cardCompleted : styles.cardPending,
      ]}
      onPress={() => navigation.navigate('Edit', { task: item })}
    >
      <View style={styles.emojiBubble}>
        <Text style={styles.emojiText}>{item.emoji || '📌'}</Text>
      </View>

      <Text
        style={[
          styles.taskText,
          item.completed && styles.taskTextCompleted,
        ]}
      >
        {item.description}
      </Text>

      <View
        style={[
          styles.badge,
          item.completed ? styles.badgeCompleted : styles.badgePending,
        ]}
      >
        <Text style={styles.badgeText}>
          {item.completed ? '🎉 Done!' : '🔥 To-Do'}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.progressBox}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>Today's Vibe Meter</Text>
          <Text style={styles.progressPercent}>{progressPercent}%</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="🔍 Find a quest..."
        placeholderTextColor="#9CA3AF"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>🦄 Nothing here! Tap below to add a quest.</Text>
        }
      />

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.primaryButton}
          onPress={() => navigation.navigate('Add')}
        >
          <Text style={styles.buttonText}>➕ ADD NEW QUEST</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.secondaryButton}
          onPress={handleOverallStatus}
        >
          <Text style={styles.buttonText}>🏆 CHECK OVERALL STATS</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FEF9E7',
    padding: 16,
  },
  progressBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 2,
    borderColor: '#1F2937',
    marginBottom: 12,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  progressTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1F2937',
  },
  progressPercent: {
    fontSize: 15,
    fontWeight: '900',
    color: '#7C3AED',
  },
  progressTrack: {
    height: 12,
    backgroundColor: '#EDE9FE',
    borderRadius: 999,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#8B5CF6',
    borderRadius: 999,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#1F2937',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
    color: '#1F2937',
  },
  listContainer: {
    paddingBottom: 12,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#1F2937',
    marginBottom: 10,
  },
  cardPending: {
    backgroundColor: '#FFFFFF',
  },
  cardCompleted: {
    backgroundColor: '#ECFDF5',
  },
  emojiBubble: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FEF3C7',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 1.5,
    borderColor: '#1F2937',
  },
  emojiText: {
    fontSize: 20,
  },
  taskText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1F2937',
    flex: 1,
    marginRight: 8,
  },
  taskTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#6B7280',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: '#1F2937',
  },
  badgeCompleted: {
    backgroundColor: '#6EE7B7',
  },
  badgePending: {
    backgroundColor: '#FDE68A',
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#1F2937',
  },
  emptyText: {
    textAlign: 'center',
    color: '#6B7280',
    marginTop: 30,
    fontSize: 16,
    fontWeight: '600',
  },
  buttonGroup: {
    gap: 10,
    paddingTop: 6,
  },
  primaryButton: {
    backgroundColor: '#F59E0B',
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: '#1F2937',
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: '#10B981',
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