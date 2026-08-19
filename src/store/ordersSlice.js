import { createSlice } from '@reduxjs/toolkit';

const ordersSlice = createSlice({
  name: 'orders',
  initialState: {
    items: []
  },
  reducers: {
    createOrder: (state, action) => {
      state.items.unshift(action.payload);
    }
  }
});

export const { createOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
