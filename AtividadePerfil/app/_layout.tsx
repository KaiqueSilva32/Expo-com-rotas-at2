import { Tabs } from 'expo-router';
import React from 'react';

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#4a90e2' },
        headerTintColor: '#fff',
        tabBarActiveTintColor: '#4a90e2',
      }}
    >
      {/* Aba Home */}
      <Tabs.Screen
        name="screens/HomeScreen"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
        }}
      />

      {/* Aba Perfil */}
      <Tabs.Screen
        name="screens/ProfileScreen"
        options={{
          title: 'Perfil',
          tabBarLabel: 'Perfil',
        }}
      />

      {/* Modal (não mostra na navbar nem aba) */}
      <Tabs.Screen
        name="screens/EditProfileModal"
        options={{
          title: '',
          tabBarButton: () => null,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
