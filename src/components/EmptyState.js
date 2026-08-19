import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';

export default function EmptyState({ title, message }) {
  return (
    <View style={styles.container}>
      <Text variant="titleMedium">{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 32,
    alignItems: 'center'
  },
  message: {
    marginTop: 8,
    color: '#6b7280',
    textAlign: 'center'
  }
});
