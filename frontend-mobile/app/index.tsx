import React, { useEffect } from 'react'
import { useRouter } from 'expo-router'
import { View } from 'react-native'

export default function Index() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to tabs on mount
    router.replace('/(tabs)')
  }, [router])

  return <View style={{ flex: 1 }} />
}
