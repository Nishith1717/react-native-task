import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, SegmentedButtons, Snackbar, Text } from 'react-native-paper';
import { useDispatch, useSelector } from 'react-redux';

import { addToCart } from '../store/cartSlice';
import Screen from '../components/Screen';

export default function ShoeDetailsScreen({ route, navigation }) {
  const { shoeId } = route.params;
  const shoe = useSelector((state) =>
    state.shoes.items.find((item) => item.id === shoeId)
  );
  const dispatch = useDispatch();
  const [size, setSize] = useState(shoe?.sizes?.[0] || '');
  const [visible, setVisible] = useState(false);

  if (!shoe) {
    return (
      <Screen>
        <Text style={styles.notFound}>Shoe not found.</Text>
      </Screen>
    );
  }

  const handleAdd = () => {
    dispatch(addToCart({ shoe, size }));
    setVisible(true);
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        {shoe.image && <Image source={{ uri: shoe.image }} style={styles.image} />}
        <Text variant="headlineSmall" style={styles.brand}>{shoe.brand}</Text>
        <Text variant="titleLarge">₹{shoe.price.toLocaleString('en-IN')}</Text>

        <Text variant="titleMedium" style={styles.label}>Select size</Text>
        <SegmentedButtons
          value={size}
          onValueChange={setSize}
          buttons={shoe.sizes.map((item) => ({ value: item, label: item }))}
        />

        <Button mode="contained" onPress={handleAdd} style={styles.button}>
          Add to Cart
        </Button>
        <Button onPress={() => navigation.navigate('Cart')}>
          Go to Cart
        </Button>
      </ScrollView>

      <Snackbar visible={visible} onDismiss={() => setVisible(false)} duration={1800}>
        Added to cart
      </Snackbar>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 12,
    marginBottom: 20
  },
  brand: {
    fontWeight: '800',
    marginBottom: 8
  },
  label: {
    marginTop: 24,
    marginBottom: 10
  },
  button: {
    marginTop: 24
  },
  notFound: {
    padding: 24
  }
});
