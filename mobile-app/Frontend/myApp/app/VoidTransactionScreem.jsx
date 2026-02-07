import React from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function VoidedTransactionsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  // Example voided transactions
  const voidedTransactions = [
    { id: 1, cashier: "Cashier A", transaction: "#1234", date: "Oct 30, 2025" },
    { id: 2, cashier: "Cashier B", transaction: "#1256", date: "Oct 30, 2025" },
    { id: 3, cashier: "Cashier C", transaction: "#1289", date: "Oct 31, 2025" },
    { id: 4, cashier: "Cashier D", transaction: "#1302", date: "Oct 31, 2025" },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#FF9800" barStyle="dark-content" />
      
      {/* Header */}
      <View style={styles.header}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <MaterialCommunityIcons name="arrow-left" size={28} color="white" />
        </TouchableOpacity>

        <Text style={styles.title}>Voided Transactions</Text>
        <Text style={styles.subtitle}>Review recently voided transactions</Text>
      </View>

      {/* List */}
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {voidedTransactions.map((item) => (
          <View key={item.id} style={styles.transactionCard}>
            <Text style={styles.transactionText}>
              {item.transaction} - {item.cashier}
            </Text>
            <Text style={styles.transactionDate}>{item.date}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },
  header: {
    backgroundColor: '#FF9800',
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: 'center',
    position: 'relative', // for back button absolute positioning
  },
  backButton: {
    position: 'absolute',
    left: 15,
    top: 25, // adjust based on paddingTop/insets
    zIndex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  subtitle: {
    fontSize: 14,
    color: '#fff',
    marginTop: 5,
  },
  transactionCard: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginTop: 10,
    padding: 15,
    borderRadius: 8,
    elevation: 2,
  },
  transactionText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  transactionDate: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
});
