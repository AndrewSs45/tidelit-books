import React from 'react'
import { Stack } from 'expo-router'

export default function BooksLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: 'Books',
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="[id]"
        options={{
          title: 'Book Details',
          headerShown: true,
          headerBackTitle: 'Back',
        }}
      />
    </Stack>
  )
}
