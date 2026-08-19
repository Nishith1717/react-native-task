import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { PaperProvider } from 'react-native-paper';
import ShoeCard from '../ShoeCard';

describe('ShoeCard', () => {
  const shoe = {
    id: '1',
    brand: 'Nike Air',
    price: 5000,
    sizes: ['8', '9'],
    image: ''
  };

  it('renders shoe information and handles press', () => {
    const onPress = jest.fn();

    const { getByText } = render(
      <PaperProvider>
        <ShoeCard shoe={shoe} onPress={onPress} />
      </PaperProvider>
    );

    expect(getByText('Nike Air')).toBeTruthy();
    expect(getByText('₹5,000')).toBeTruthy();

    fireEvent.press(getByText('View'));
    expect(onPress).toHaveBeenCalled();
  });
});
