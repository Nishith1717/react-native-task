import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import { store, persistor } from './src/store/store';
import LoginScreen from './src/screens/LoginScreen';
import HomeScreen from './src/screens/HomeScreen';
import ShoeDetailsScreen from './src/screens/ShoeDetailsScreen';
import CartScreen from './src/screens/CartScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import AdminDashboardScreen from './src/screens/admin/AdminDashboardScreen';
import ShoeFormScreen from './src/screens/admin/ShoeFormScreen';

const Stack = createNativeStackNavigator();

function RootNavigator() {
  const user = useSelector((state) => state.auth.user);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        {!user ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : user.role === 'admin' ? (
          <>
            <Stack.Screen
              name="AdminDashboard"
              component={AdminDashboardScreen}
              options={{ title: 'Admin Dashboard' }}
            />
            <Stack.Screen
              name="ShoeForm"
              component={ShoeFormScreen}
              options={({ route }) => ({
                title: route.params?.shoe ? 'Edit Shoe' : 'Add Shoe'
              })}
            />
            <Stack.Screen
              name="Orders"
              component={OrdersScreen}
              options={{ title: 'All Orders' }}
            />
          </>
        ) : (
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'Shoe Cart' }}
            />
            <Stack.Screen
              name="ShoeDetails"
              component={ShoeDetailsScreen}
              options={{ title: 'Shoe Details' }}
            />
            <Stack.Screen
              name="Cart"
              component={CartScreen}
              options={{ title: 'Cart' }}
            />
            <Stack.Screen
              name="Orders"
              component={OrdersScreen}
              options={{ title: 'Orders' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
        loading={
          <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <ActivityIndicator size="large" />
          </View>
        }
      >
        <PaperProvider>
          <StatusBar style="dark" backgroundColor="#ffffff" />
          <RootNavigator />
        </PaperProvider>
      </PersistGate>
    </Provider>
  );
}
