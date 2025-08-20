import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from 'react-native-paper';

export function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>LeetCode-style MVP</Text>
      <Text>Navigation, Query, Store, and Firebase to be wired next.</Text>
      <Button mode="contained" style={styles.cta}>Get Started</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  title: { marginBottom: 12 },
  cta: { marginTop: 24, width: 200 },
});


