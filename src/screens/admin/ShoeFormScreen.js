import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, View } from 'react-native';
import { Button, Chip, HelperText, Text, TextInput } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';
import { useDispatch } from 'react-redux';

import { addShoe, updateShoe } from '../../store/shoesSlice';
import Screen from '../../components/Screen';

export default function ShoeFormScreen({ route, navigation }) {
  const editingShoe = route.params?.shoe;
  const dispatch = useDispatch();

  const [brand, setBrand] = useState(editingShoe?.brand || '');
  const [price, setPrice] = useState(editingShoe ? String(editingShoe.price) : '');
  const [sizeInput, setSizeInput] = useState('');
  const [sizes, setSizes] = useState(editingShoe?.sizes || []);
  const [image, setImage] = useState(editingShoe?.image || '');
  const [error, setError] = useState('');

  const addSize = () => {
    const value = sizeInput.trim();
    if (value && !sizes.includes(value)) {
      setSizes((current) => [...current, value]);
      setSizeInput('');
    }
  };

  const removeSize = (size) => {
    setSizes((current) => current.filter((item) => item !== size));
  };

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert('Permission required', 'Please allow photo library access.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const save = () => {
    const numericPrice = Number(price);

    if (!brand.trim()) {
      setError('Brand is required.');
      return;
    }

    if (!numericPrice || numericPrice <= 0) {
      setError('Enter a valid price.');
      return;
    }

    if (!sizes.length) {
      setError('Add at least one available size.');
      return;
    }

    const shoe = {
      id: editingShoe?.id || `shoe-${Date.now()}`,
      brand: brand.trim(),
      price: numericPrice,
      sizes,
      image
    };

    dispatch(editingShoe ? updateShoe(shoe) : addShoe(shoe));
    navigation.goBack();
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.container}>
        <TextInput
          label="Brand"
          value={brand}
          onChangeText={setBrand}
          mode="outlined"
          style={styles.input}
        />

        <TextInput
          label="Cost / Price"
          value={price}
          onChangeText={setPrice}
          keyboardType="numeric"
          mode="outlined"
          style={styles.input}
        />

        <Text variant="titleMedium" style={styles.label}>Available sizes</Text>

        <View style={styles.sizeInput}>
          <TextInput
            label="Size"
            value={sizeInput}
            onChangeText={setSizeInput}
            keyboardType="numeric"
            mode="outlined"
            style={{ flex: 1 }}
          />
          <Button mode="contained" onPress={addSize}>Add</Button>
        </View>

        <View style={styles.chips}>
          {sizes.map((size) => (
            <Chip key={size} onClose={() => removeSize(size)} style={styles.chip}>
              {size}
            </Chip>
          ))}
        </View>

        <Button mode="outlined" onPress={pickImage} style={styles.imageButton}>
          {image ? 'Change Image' : 'Add Shoe Image'}
        </Button>

        {image ? <Image source={{ uri: image }} style={styles.preview} /> : null}

        {!!error && <HelperText type="error">{error}</HelperText>}

        <Button mode="contained" onPress={save} style={styles.save}>
          {editingShoe ? 'Update Shoe' : 'Save Shoe'}
        </Button>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20
  },
  input: {
    marginBottom: 16
  },
  label: {
    marginBottom: 10
  },
  sizeInput: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center'
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12
  },
  chip: {
    marginBottom: 4
  },
  imageButton: {
    marginTop: 24
  },
  preview: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginTop: 12
  },
  save: {
    marginTop: 24,
    marginBottom: 30
  }
});
