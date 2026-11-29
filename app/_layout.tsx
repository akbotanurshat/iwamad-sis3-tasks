import React from 'react';
import { Stack } from 'expo-router';
import { TasksProvider } from '../src/context/TasksContext';

export default function RootLayout() {
  return (
    <TasksProvider>
      <Stack screenOptions={{ headerShown: true }}>
        <Stack.Screen name="index" options={{ title: 'Tasks' }} />
      </Stack>
    </TasksProvider>
  );
}