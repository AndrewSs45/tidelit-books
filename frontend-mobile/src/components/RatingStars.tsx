import React from 'react'
import { View, Text, StyleSheet } from 'react-native'

interface RatingStarsProps {
  rating: number
  size?: 'small' | 'medium' | 'large'
}

export const RatingStars: React.FC<RatingStarsProps> = ({ rating, size = 'medium' }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1)

  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return { fontSize: 14 }
      case 'large':
        return { fontSize: 24 }
      default:
        return { fontSize: 18 }
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.stars}>
        {stars.map((star) => (
          <Text
            key={star}
            style={[styles.star, getSizeStyle(), { color: star <= Math.ceil(rating) ? '#ffc107' : '#ddd' }]}
          >
            ★
          </Text>
        ))}
      </View>
      <Text style={styles.value}>{rating > 0 ? rating.toFixed(1) : 'Not rated'}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stars: {
    flexDirection: 'row',
    gap: 4,
  },
  star: {
    fontSize: 18,
  },
  value: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
})
