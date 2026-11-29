import React, { useState } from 'react';
import { View, TextInput, Pressable, Text, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const save = () => {
    if (title.trim() === '') {
      setError('Title cannot be empty');
      return;
    }
    addTask(title.trim());
    router.back();
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Task title"
        value={title}
        onChangeText={(t) => { setTitle(t); setError(''); }}
        returnKeyType="done"
        onSubmitEditing={save}
        autoFocus
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Pressable
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
        onPress={save}
      >
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 12, minHeight: 44, fontSize: 16 },
  error: { color: 'red' },
  button: { backgroundColor: '#007AFF', padding: 14, borderRadius: 8, minHeight: 44, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});