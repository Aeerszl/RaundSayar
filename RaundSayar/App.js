import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen, SettingsScreen, TimerScreen, StateManagementScreen } from './src/screens';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#f8fafc',
          },
          headerTintColor: '#1e293b',
          headerTitleStyle: {
            fontWeight: '700',
          },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: 'Ayarlar',
            headerBackTitle: 'Geri',
          }}
        />
        <Stack.Screen
          name="StateManagement"
          component={StateManagementScreen}
          options={{
            title: 'State Management',
            headerBackTitle: 'Geri',
          }}
        />
        <Stack.Screen
          name="Timer"
          component={TimerScreen}
          options={{
            title: 'Zamanlayıcı',
            headerBackTitle: 'Ayarlar',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
