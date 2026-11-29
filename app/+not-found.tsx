import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { router, Stack } from 'expo-router';

export default function NotFoundScreen() {
  return (
    <View style={styles.center}>
      <Stack.Screen options={{ title: '404' }} />
      <Text style={styles.big}>404</Text>
      <Text style={styles.text}>Page not found</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && { opacity: 0.7 }]}
        onPress={() => router.replace('/')}
      >
        <Text style={styles.buttonText}>Go to home</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
  big: { fontSize: 48, fontWeight: 'bold' },
  text: { fontSize: 18 },
  button: { backgroundColor: '#007AFF', padding: 14, borderRadius: 8, minHeight: 44, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold' },
});