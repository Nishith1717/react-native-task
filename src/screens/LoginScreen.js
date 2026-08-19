import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, SegmentedButtons, Text, TextInput } from 'react-native-paper';
import { useDispatch } from 'react-redux';

import { login } from '../store/authSlice';
import Screen from '../components/Screen';

export default function LoginScreen() {
  const dispatch = useDispatch();
  const [name, setName] = useState('');
  const [role, setRole] = useState('user');

  const handleLogin = () => {
    dispatch(
      login({
        id: `${role}-demo`,
        name: name.trim() || (role === 'admin' ? 'Admin' : 'User'),
        role
      })
    );
  };

  return (
    <Screen>
      <View style={styles.container}>
        <Text variant="headlineLarge" style={styles.title}>Shoe Cart</Text>
        <Text style={styles.subtitle}>Expo React Native Assessment</Text>

        <TextInput
          label="Name"
          value={name}
          onChangeText={setName}
          mode="outlined"
          style={styles.input}
        />

        <SegmentedButtons
          value={role}
          onValueChange={setRole}
          buttons={[
            { value: 'user', label: 'User' },
            { value: 'admin', label: 'Admin' }
          ]}
        />

        <Button mode="contained" onPress={handleLogin} style={styles.login}>
          Continue
        </Button>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24
  },
  title: {
    textAlign: 'center',
    fontWeight: '800'
  },
  subtitle: {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 32
  },
  input: {
    marginBottom: 16
  },
  login: {
    marginTop: 24,
    paddingVertical: 4
  }
});
