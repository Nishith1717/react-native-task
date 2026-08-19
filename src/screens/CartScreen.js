import React from 'react';
import { FlatList, Image, StyleSheet, View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import { clearCart, removeFromCart } from '../store/cartSlice';
import { createOrder } from '../store/ordersSlice';
import Screen from '../components/Screen';
import EmptyState from '../components/EmptyState';

export default function CartScreen({ navigation }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const items = useSelector((state) => state.cart.items);

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const buy = () => {
    if (!items.length) return;

    dispatch(
      createOrder({
        id: `ORD-${Date.now()}`,
        userId: user.id,
        userName: user.name,
        items,
        total,
        status: 'Placed',
        createdAt: new Date().toISOString()
      })
    );
    dispatch(clearCart());
    navigation.navigate('Orders');
  };

  if (!items.length) {
    return (
      <Screen>
        <EmptyState title="Your cart is empty" message="Add a shoe to your cart first." />
        <Button onPress={() => navigation.navigate('Home')}>Continue Shopping</Button>
      </Screen>
    );
  }

  return (
    <Screen>
      <FlatList
        data={items}
        keyExtractor={(item) => `${item.shoeId}-${item.size}`}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Card style={styles.card}>
            <View style={styles.row}>
              {item.image ? <Image source={{ uri: item.image }} style={styles.image} /> : null}
              <View style={styles.info}>
                <Text variant="titleMedium">{item.brand}</Text>
                <Text>Size: {item.size}</Text>
                <Text>Qty: {item.quantity}</Text>
                <Text style={styles.price}>
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </Text>
                <Button
                  textColor="#dc2626"
                  onPress={() =>
                    dispatch(removeFromCart({ shoeId: item.shoeId, size: item.size }))
                  }
                >
                  Remove
                </Button>
              </View>
            </View>
          </Card>
        )}
        ListFooterComponent={
          <View style={styles.footer}>
            <Text variant="headlineSmall">
              Total: ₹{total.toLocaleString('en-IN')}
            </Text>
            <Button mode="contained" onPress={buy} style={styles.buy}>
              Buy
            </Button>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 12
  },
  card: {
    marginBottom: 10
  },
  row: {
    flexDirection: 'row',
    padding: 10
  },
  image: {
    width: 110,
    height: 110,
    borderRadius: 8
  },
  info: {
    flex: 1,
    paddingLeft: 12
  },
  price: {
    fontWeight: '800',
    marginTop: 4
  },
  footer: {
    padding: 16,
    alignItems: 'stretch'
  },
  buy: {
    marginTop: 12
  }
});
