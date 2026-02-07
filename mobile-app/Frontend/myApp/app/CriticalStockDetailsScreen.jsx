import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';

export default function CriticalStockDetailsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();

  // Get items passed via navigation
  const criticalStockItems = route.params?.items || [];

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#FF9800" barStyle="dark-content" />

      <View style={styles.topRed}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ position: 'absolute', left: 20, top: 25 }}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Critical Stock Items</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {criticalStockItems.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 20, color: '#666' }}>No critical stock items.</Text>
        ) : (
          criticalStockItems.map(item => (
            <View key={item.raw_item_id} style={styles.itemCard}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemStock}>{item.quantity} {item.unit} left in stock</Text>
              <Text style={styles.itemSupplier}>Supplier: {item.supplier}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#f9f9f9' },
  topRed: { backgroundColor: '#FF9800', padding: 20, alignItems: 'center', marginBottom: 10, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  scrollContent: { padding: 15 },
  itemCard: { backgroundColor: 'white', borderRadius: 12, padding: 15, marginBottom: 10, elevation: 2 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemStock: { fontSize: 14, color: '#F44336', marginTop: 4 },
  itemSupplier: { fontSize: 12, color: '#999', marginTop: 2 },
});
