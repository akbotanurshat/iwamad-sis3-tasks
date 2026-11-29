import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();
  const numId = Number(id);
  const task = tasks.find((t) => t.id === numId);

  if (!task) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Task not found (id: {id})</Text>
        <Pressable onPress={() => router.replace('/')}>
          <Text style={styles.link}>Back to list</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />
      <Text style={styles.title}>{task.title}</Text>
      {task.notes ? <Text style={styles.notes}>{task.notes}</Text> : null}
      <Text style={styles.status}>{task.done ? 'Done' : 'Not done'}</Text>
      <Pressable
        style={({ pressed }) => [styles.deleteBtn, pressed && { opacity: 0.7 }]}
        onPress={() => { deleteTask(task.id); router.back(); }}
      >
        <Text style={styles.deleteBtnText}>Delete Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  notFound: { fontSize: 16, color: '#c00', textAlign: 'center' },
  link: { color: '#007AFF', fontSize: 16 },
  title: { fontSize: 22, fontWeight: 'bold' },
  notes: { fontSize: 16, color: '#444' },
  status: { fontSize: 14, color: '#666' },
  deleteBtn: { backgroundColor: '#c00', padding: 14, borderRadius: 8, minHeight: 44, alignItems: 'center', marginTop: 24 },
  deleteBtnText: { color: '#fff', fontWeight: 'bold' },
});