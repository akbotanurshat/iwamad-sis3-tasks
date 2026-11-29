import React from 'react';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { TasksProvider } from '../src/context/TasksContext';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TasksProvider>
        <Stack screenOptions={{ headerShown: true }}>
          <Stack.Screen name="index" options={{ title: 'Tasks' }} />
          <Stack.Screen 
            name="new" 
            options={{ 
              title: 'New Task', 
              presentation: 'modal', 
              animation: 'slide_from_bottom' 
            }} 
          />
          <Stack.Screen name="tasks/[id]" options={{ title: 'Task' }} />
          <Stack.Screen name="+not-found" options={{ title: '404' }} />
        </Stack>
      </TasksProvider>
    </GestureHandlerRootView>
  );
}