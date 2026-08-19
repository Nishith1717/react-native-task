import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import Screen from '../../components/Screen';
import { deleteShoe } from '../../store/shoesSlice';
import { logout } from '../../store/authSlice';

export default function AdminDashboardScreen({ navigation }) {
  const dispatch = useDispatch();
  const shoes = useSelector((state) => state.shoes.items);
  const orders = useSelector((state) => state.orders.items);
  const user = useSelector((state) => state.auth.user);

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text variant="titleLarge">Welcome, {user.name}</Text>
          <Text style={styles.muted}>{shoes.length} shoes · {orders.length} orders</Text>
        </View>
        <Button onPress={() => dispatch(logout())}>Logout</Button>
      </View>

      <View style={styles.actions}>
        <Button mode="contained" onPress={() => navigation.navigate('ShoeForm')}>
          + Add Shoe
        </Button>
        <Button mode="outlined" onPress={() => navigation.navigate('Orders')}>
          View Orders
        </Button>
      </View>

      <FlatList
        data={shoes}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <Card.Content>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium">{item.brand}</Text>
                  <Text>₹{item.price.toLocaleString('en-IN')}</Text>
                  <Text style={styles.muted}>Sizes: {item.sizes.join(', ')}</Text>
                </View>
                <View>
                  <Button onPress={() => navigation.navigate('ShoeForm', { shoe: item })}>
                    Edit
                  </Button>
                  <Button
                    textColor="#dc2626"
                    onPress={() => dispatch(deleteShoe(item.id))}
                  >
                    Delete
                  </Button>
                </View>
              </View>
            </Card.Content>
          </Card>
        )}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  muted: {
    color: '#6b7280',
    marginTop: 4
  },
  actions: {
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    gap: 10
  },
  list: {
    padding: 12
  },
  card: {
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center'
  }
});
