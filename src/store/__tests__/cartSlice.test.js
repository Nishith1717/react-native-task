import reducer, { addToCart, removeFromCart, clearCart } from '../cartSlice';

const shoe = {
  id: '1',
  brand: 'Nike',
  price: 1000,
  sizes: ['8'],
  image: ''
};

describe('cartSlice', () => {
  it('adds a new item', () => {
    const state = reducer(undefined, addToCart({ shoe, size: '8' }));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].brand).toBe('Nike');
    expect(state.items[0].quantity).toBe(1);
  });

  it('increments quantity for same shoe and size', () => {
    let state = reducer(undefined, addToCart({ shoe, size: '8' }));
    state = reducer(state, addToCart({ shoe, size: '8' }));

    expect(state.items[0].quantity).toBe(2);
  });

  it('removes an item', () => {
    let state = reducer(undefined, addToCart({ shoe, size: '8' }));
    state = reducer(state, removeFromCart({ shoeId: '1', size: '8' }));

    expect(state.items).toHaveLength(0);
  });

  it('clears the cart', () => {
    let state = reducer(undefined, addToCart({ shoe, size: '8' }));
    state = reducer(state, clearCart());

    expect(state.items).toHaveLength(0);
  });
});
