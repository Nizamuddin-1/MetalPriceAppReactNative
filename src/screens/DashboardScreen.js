import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';

export default function DashboardScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard - Metal Prices</Text>
      <Button title="View Gold Details" onPress={() => navigation.navigate('Details', { metal: 'Gold' })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '600' }
});