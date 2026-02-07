import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity, ActivityIndicator } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import axios from 'axios';

export default function InventoryScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [rawItems, setRawItems] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch raw items
        const rawResponse = await axios.get('http://10.42.131.201:5200/api/raw-items');
        setRawItems(rawResponse.data);

        // Fetch products
        const prodResponse = await axios.get('http://10.42.131.201:5200/api/menu');
        setProducts(prodResponse.data);

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter low-stock and critical-stock raw items
  const lowStockItems = rawItems.filter(item => item.quantity <= 10);
  const criticalStockItems = rawItems.filter(item => item.quantity <= 15 && item.quantity >= 11);

  const InventoryCard = ({ iconName, iconColor, title, value, onPress }) => (
    <TouchableOpacity style={styles.card} onPress={onPress} disabled={!onPress}>
      <View style={styles.cardHeader}>
        <MaterialCommunityIcons name={iconName} size={20} color={iconColor} />
        <Text style={styles.cardTitle}>{title}</Text>
      </View>
      <Text style={[styles.cardValue, { color: iconColor }]}>{value}</Text>
    </TouchableOpacity>
  );

  const LowStockCard = ({ item }) => (
    <View style={styles.lowStockCard}>
      <Text style={styles.lowStockName}>{item.name}</Text>
      <Text style={styles.lowStockQty}>Qty: {item.quantity} {item.unit}</Text>
      <Text style={styles.lowStockSupplier}>Supplier: {item.supplier}</Text>
    </View>
  );

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#388E3C" barStyle="dark-content" />

      <View style={styles.topGreen}>
        <Text style={styles.headerTitle}>Inventory</Text>
        <Text style={styles.headerSubtitle}>Overview & Reports</Text>
        <Text style={styles.date}>Friday, October 31, 2025</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionHeader}>Inventory Summary</Text>
        <View style={styles.metricsRow}>
          <InventoryCard
            iconName="cube-outline"
            iconColor="#4CAF50"
            title="Total Products"
            value={`${products.length} Items`}
          />
          <InventoryCard
            iconName="clipboard-check-outline"
            iconColor="#2196F3"
            title="Available Products"
            value={`${products.filter(p => p.status === "available").length} Items`}
          />
        </View>

        <Text style={styles.sectionHeader}>Low Stock Report</Text>
        <View style={styles.metricsRow}>
          <InventoryCard
            iconName="alert-circle-outline"
            iconColor="#F44336"
            title="Low Stock Items"
            value={`${lowStockItems.length} Items`}
            onPress={() => navigation.navigate('LowStockDetails', { items: lowStockItems })}
          />
          <InventoryCard
            iconName="clock-alert-outline"
            iconColor="#FF9800"
            title="Critical Stock"
            value={`${criticalStockItems.length} Items`}
            onPress={() => navigation.navigate('CriticalStockDetails', { items: criticalStockItems })}
          />
        </View>

        <Text style={styles.sectionHeader}>Low Stock Items</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#F44336" />
        ) : (
          lowStockItems.map(item => (
            <LowStockCard key={item.raw_item_id} item={item} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

// ...styles remain the same

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#f9f9f9' },
  topGreen: { backgroundColor: '#388E3C', padding: 20, alignItems: 'center', borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  headerSubtitle: { fontSize: 18, color: 'white', marginTop: 4 },
  date: { fontSize: 14, color: '#e0e0e0', marginTop: 2 },
  scrollContent: { padding: 15 },
  sectionHeader: { fontSize: 18, fontWeight: 'bold', marginVertical: 10 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  card: { width: '48%', backgroundColor: 'white', borderRadius: 12, padding: 15, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  cardTitle: { marginLeft: 6, fontSize: 12, color: '#666' },
  cardValue: { fontSize: 24, fontWeight: 'bold' },
  overviewCard: { backgroundColor: 'white', borderRadius: 12, padding: 20, elevation: 2, marginBottom: 20 },
  overviewText: { fontSize: 14, lineHeight: 24, color: '#333' },
  lowStockCard: { backgroundColor: '#fff3f3', borderRadius: 12, padding: 15, marginBottom: 10, borderLeftWidth: 4, borderLeftColor: '#F44336', elevation: 2 },
  lowStockName: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  lowStockQty: { fontSize: 14, color: '#666', marginTop: 2 },
  lowStockSupplier: { fontSize: 12, color: '#999', marginTop: 2 },
});
