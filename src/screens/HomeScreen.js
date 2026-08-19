import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Appbar, Badge, Button, Text } from 'react-native-paper';
import { useSelector } from 'react-redux';

import Screen from '../components/Screen';
import ShoeCard from '../components/ShoeCard';
import EmptyState from '../components/EmptyState';

export default function HomeScreen({ navigation }) {
  const shoes = useSelector((state) => state.shoes.items);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text variant="titleLarge">Available Shoes</Text>
          <Text style={styles.subtitle}>{shoes.length} products</Text>
        </View>
        <View style={styles.actions}>
          <Button onPress={() => navigation.navigate('Orders')}>Orders</Button>
          <Button mode="contained" onPress={() => navigation.navigate('Cart')}>
            Cart {cartCount > 0 ? `(${cartCount})` : ''}
          </Button>
        </View>
      </View>

      {shoes.length === 0 ? (
        <EmptyState title="No shoes" message="The admin has not added any shoes yet." />
      ) : (
        <FlatList
          data={shoes}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ShoeCard
              shoe={item}
              onPress={() => navigation.navigate('ShoeDetails', { shoeId: item.id })}
            />
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  subtitle: {
    color: '#6b7280',
    marginTop: 3
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  list: {
    paddingHorizontal: 6,
    paddingBottom: 20
  }
});
