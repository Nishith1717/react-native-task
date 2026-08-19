import { createSlice } from '@reduxjs/toolkit';
import { initialShoes } from '../data/seed';

const shoesSlice = createSlice({
  name: 'shoes',
  initialState: {
    items: initialShoes
  },
  reducers: {
    addShoe: (state, action) => {
      state.items.push(action.payload);
    },
    updateShoe: (state, action) => {
      const index = state.items.findIndex((item) => item.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteShoe: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    }
  }
});

export const { addShoe, updateShoe, deleteShoe } = shoesSlice.actions;
export default shoesSlice.reducer;
