import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: []
  },
  reducers: {
    addToCart: (state, action) => {
      const { shoe, size, quantity = 1 } = action.payload;
      const existing = state.items.find(
        (item) => item.shoeId === shoe.id && item.size === size
      );

      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({
          shoeId: shoe.id,
          brand: shoe.brand,
          price: shoe.price,
          image: shoe.image,
          size,
          quantity
        });
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => !(item.shoeId === action.payload.shoeId && item.size === action.payload.size)
      );
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
