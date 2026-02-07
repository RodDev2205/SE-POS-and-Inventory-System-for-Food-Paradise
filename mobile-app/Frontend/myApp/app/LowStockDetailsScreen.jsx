import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios'; // Make sure axios is installed

export default function LowStockDetailsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [lowStockItems, setLowStockItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLowStockItems = async () => {
      try {
        const response = await axios.get('http://10.42.131.201:5200/api/raw-items'); // Replace with your backend URL
        const items = response.data;
        // Filter items with quantity <= 10
        const filtered = items.filter(item => item.quantity <= 10);
        setLowStockItems(filtered);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchLowStockItems();
  }, []);

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#F44336" barStyle="dark-content" />

      {/* Header with Back Button */}
      <View style={styles.topGreen}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ position: 'absolute', left: 20, top: 25 }}>
          <MaterialCommunityIcons name="arrow-left" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Low Stock Items</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {loading ? (
          <ActivityIndicator size="large" color="#F44336" />
        ) : lowStockItems.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 20, color: '#666' }}>All items are sufficiently stocked.</Text>
        ) : (
          lowStockItems.map((item) => (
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
  topGreen: { backgroundColor: '#F44336', padding: 20, alignItems: 'center', borderBottomLeftRadius: 20, borderBottomRightRadius: 20, marginBottom: 10 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  scrollContent: { padding: 15 },
  itemCard: { backgroundColor: 'white', borderRadius: 12, padding: 15, marginBottom: 10, elevation: 2 },
  itemName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  itemStock: { fontSize: 14, color: '#F44336', marginTop: 4 },
  itemSupplier: { fontSize: 12, color: '#999', marginTop: 2 },
});
