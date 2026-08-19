import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import { logout } from '../store/authSlice';
import Screen from '../components/Screen';
import EmptyState from '../components/EmptyState';

export default function OrdersScreen() {
  const dispatch = useDispatch();
  const orders = useSelector((state) => state.orders.items);
  const user = useSelector((state) => state.auth.user);

  return (
    <Screen>
      <View style={styles.top}>
        <View>
          <Text variant="titleLarge">Orders</Text>
          <Text style={styles.muted}>Signed in as {user.name}</Text>
        </View>
        <Button onPress={() => dispatch(logout())}>Logout</Button>
      </View>

      {!orders.length ? (
        <EmptyState title="No orders" message="Orders will appear here after a purchase." />
      ) : (
        <ScrollView horizontal>
          <View style={styles.table}>
            <View style={[styles.tableRow, styles.headerRow]}>
              <Text style={styles.cell}>Order ID</Text>
              <Text style={styles.cell}>Customer</Text>
              <Text style={styles.cell}>Items</Text>
              <Text style={styles.cell}>Total</Text>
              <Text style={styles.cell}>Status</Text>
              <Text style={styles.cell}>Date</Text>
            </View>

            {orders.map((order) => (
              <View key={order.id} style={styles.tableRow}>
                <Text style={styles.cell}>{order.id}</Text>
                <Text style={styles.cell}>{order.userName}</Text>
                <Text style={styles.cell}>{order.items.length}</Text>
                <Text style={styles.cell}>₹{order.total.toLocaleString('en-IN')}</Text>
                <Text style={styles.cell}>{order.status}</Text>
                <Text style={styles.cell}>
                  {new Date(order.createdAt).toLocaleDateString('en-IN')}
                </Text>
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  top: {
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  muted: {
    color: '#6b7280',
    marginTop: 4
  },
  table: {
    minWidth: 760,
    margin: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff'
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    minHeight: 52,
    alignItems: 'center'
  },
  headerRow: {
    backgroundColor: '#eef2ff'
  },
  cell: {
    width: 125,
    paddingHorizontal: 10,
    paddingVertical: 8
  }
});
