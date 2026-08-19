import { configureStore, combineReducers } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer, persistStore } from 'redux-persist';

import authReducer from './authSlice';
import shoesReducer from './shoesSlice';
import cartReducer from './cartSlice';
import ordersReducer from './ordersSlice';

const rootReducer = combineReducers({
  auth: authReducer,
  shoes: shoesReducer,
  cart: cartReducer,
  orders: ordersReducer
});

const persistConfig = {
  key: 'shoe-cart-root',
  storage: AsyncStorage,
  whitelist: ['auth', 'shoes', 'cart', 'orders']
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE', 'persist/REGISTER']
      }
    })
});

export const persistor = persistStore(store);
