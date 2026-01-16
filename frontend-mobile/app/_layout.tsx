import React from 'react'
import { Stack } from 'expo-router'

console.log('[app/_layout.tsx] RootLayout component loaded')
console.log('DEBUG Stack from expo-router:', { Stack })

export default function RootLayout() {
  console.log('[app/_layout.tsx] RootLayout rendering')
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  )
}
