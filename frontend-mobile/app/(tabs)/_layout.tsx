import React from 'react'
import { StyleSheet } from 'react-native'
import { Tabs } from 'expo-router'
import { FavoritesProvider } from '@/context/FavoritesContext'

console.log('[app/(tabs)/_layout.tsx] TabsLayout component loaded')

export default function TabsLayout() {
  console.log('[app/(tabs)/_layout.tsx] TabsLayout rendering')
  console.log('DEBUG Tabs component:', { Tabs })
  console.log('DEBUG FavoritesProvider:', { FavoritesProvider })
  return (
    <FavoritesProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: '#0066cc',
          tabBarInactiveTintColor: '#999',
        }}
      >
        <Tabs.Screen
          name="books"
          options={{
            title: 'Books',
            tabBarLabel: 'Books',
          }}
        />

        <Tabs.Screen
          name="favorites"
          options={{
            title: 'Favorites',
            tabBarLabel: 'Favorites',
          }}
        />
      </Tabs>
    </FavoritesProvider>
  )
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
})

