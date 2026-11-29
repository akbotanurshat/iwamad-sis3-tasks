import React from 'react';
import { FlatList, Pressable, Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Animated, { Layout, FadeIn, FadeOut } from 'react-native-reanimated';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { useTasks } from '../src/context/TasksContext';
import { Task } from '../src/types';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();

  if (tasks.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No tasks. Tap «+» to add one.</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Task }) => (
    <Animated.View entering={FadeIn} exiting={FadeOut} layout={Layout.springify()}>
      <ReanimatedSwipeable
        renderRightActions={() => (
          <Pressable
            style={styles.deleteAction}
            onPress={() => deleteTask(item.id)}
          >
            <Text style={styles.deleteText}>Delete</Text>
          </Pressable>
        )}
      >
        <Pressable
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          onPress={() => router.push(`/tasks/${item.id}`)}
        >
          <Text style={styles.rowText}>{item.title}</Text>
          <Text style={styles.statusText}>{item.done ? 'Done' : 'Not done'}</Text>
        </Pressable>
      </ReanimatedSwipeable>
    </Animated.View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Text style={styles.hint}>Swipe left to delete</Text>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
      />
      <Pressable
        style={({ pressed }) => [styles.fab, pressed && { opacity: 0.7 }]}
        onPress={() => router.push('/new')}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 60, padding: 16, backgroundColor: '#fff', borderBottomWidth: 1, borderColor: '#eee', justifyContent: 'center' },
  rowPressed: { backgroundColor: '#f0f0f0' },
  rowText: { fontSize: 16, fontWeight: 'bold' },
  statusText: { fontSize: 12, color: '#888', marginTop: 4 },
  hint: { padding: 8, fontSize: 12, color: '#888', textAlign: 'center' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  emptyText: { fontSize: 16, color: '#666', textAlign: 'center' },
  deleteAction: { backgroundColor: 'red', justifyContent: 'center', alignItems: 'center', width: 80, minHeight: 44 },
  deleteText: { color: '#fff', fontWeight: 'bold' },
  fab: { position: 'absolute', right: 24, bottom: 24, width: 56, height: 56, borderRadius: 28, backgroundColor: '#007AFF', alignItems: 'center', justifyContent: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.3, shadowRadius: 4, elevation: 5 },
  fabText: { color: '#fff', fontSize: 28, lineHeight: 30 },
});