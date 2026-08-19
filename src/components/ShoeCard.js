import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { Button, Card, Text } from 'react-native-paper';

export default function ShoeCard({ shoe, onPress }) {
  return (
    <Card style={styles.card} onPress={onPress}>
      {shoe.image ? (
        <Image source={{ uri: shoe.image }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text>No image</Text>
        </View>
      )}
      <Card.Content style={styles.content}>
        <Text variant="titleMedium" numberOfLines={1}>{shoe.brand}</Text>
        <Text style={styles.price}>₹{shoe.price.toLocaleString('en-IN')}</Text>
        <Text style={styles.sizes}>Sizes: {shoe.sizes.join(', ')}</Text>
        <Button mode="contained" onPress={onPress} style={styles.button}>
          View
        </Button>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    overflow: 'hidden'
  },
  image: {
    width: '100%',
    height: 170
  },
  placeholder: {
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e5e7eb'
  },
  content: {
    paddingTop: 12
  },
  price: {
    fontWeight: '700',
    marginTop: 6
  },
  sizes: {
    color: '#6b7280',
    marginTop: 4
  },
  button: {
    marginTop: 10
  }
});
