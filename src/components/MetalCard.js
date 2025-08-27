import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function MetalCard({ name, price }) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.price}>${price}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 20, margin: 10, borderRadius: 10, backgroundColor: '#333' },
  name: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  price: { fontSize: 16, color: '#aaa' }
});