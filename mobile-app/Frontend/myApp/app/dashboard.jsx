import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, StatusBar, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// --- Metric Card Component ---
const MetricCard = ({ iconName, iconColor, title, value, isProductCount = false }) => (
  <View style={styles.card}>
    <View style={styles.cardHeader}>
      <MaterialCommunityIcons name={iconName} size={20} color={iconColor} />
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
    <Text style={isProductCount ? styles.cardValueLow : styles.cardValue}>{value}</Text>
  </View>
);

// --- Weekly Sales Chart ---
const WeeklySalesChart = () => {
  const navigation = useNavigation();
  const data = [
    { day: 'M', value: 15 }, { day: 'T', value: 18 }, { day: 'W', value: 25 },
    { day: 'T', value: 30 }, { day: 'F', value: 20 }, { day: 'S', value: 10 }, { day: 'S', value: 5 },
  ];
  const maxValue = 30;

  return (
    <View style={styles.chartContainer}>
      <Text style={styles.chartHeader}>Weekly Sales Overview</Text>

      <View style={styles.yAxis}>
        <Text style={styles.yLabel}>P40k</Text>
        <Text style={styles.yLabel}>P20k</Text>
        <Text style={styles.yLabel}>P0</Text>
      </View>

      <View style={styles.barChartArea}>
        {data.map((item, index) => (
          <View key={index} style={styles.barWrapper}>
            <View style={[styles.bar, { height: (item.value / maxValue) * 100, backgroundColor: '#4CAF50' }]} />
            <Text style={styles.xAxisLabel}>{item.day}</Text>
          </View>
        ))}
      </View>
      <TouchableOpacity onPress={() => navigation.navigate("AnalyticsTab")}>
        <Text style={styles.viewAll}>View Statistics</Text>
      </TouchableOpacity>
    </View>
  );
};

// --- Branch Performance Chart (Interactive) ---
const BranchPerformanceChart = ({ branches }) => {
  const [expanded, setExpanded] = useState(null);

  return (
    <View style={styles.chartContainer}>
      <Text style={styles.chartHeader}>Branch Performance</Text>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 }}>
        {branches.map((branch, index) => (
          <TouchableOpacity
            key={index}
            style={{ alignItems: 'center' }}
            onPress={() => setExpanded(expanded === index ? null : index)}
          >
            <View
              style={{
                width: 20,
                height: (branch.sales / 100) * 120,
                backgroundColor: branch.color,
                borderRadius: 5,
                marginBottom: 5,
              }}
            />
            <Text style={{ fontSize: 10 }}>{branch.name}</Text>

            {expanded === index && (
              <View style={styles.branchDetails}>
                {branch.details.map((d, i) => (
                  <Text key={i} style={{ fontSize: 12 }}>{d}</Text>
                ))}
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// --- Top-Selling Items (Collapsible) ---
const TopSellingItems = ({ items }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.chartContainer}>
      <TouchableOpacity onPress={() => setExpanded(!expanded)}>
        <Text style={styles.chartHeader}>Top-Selling Items {expanded ? '▲' : '▼'}</Text>
      </TouchableOpacity>

      {expanded && items.map((item, index) => (
        <Text key={index} style={{ fontSize: 14, marginVertical: 2 }}>
          • {item.name} - {item.quantity} sold
        </Text>
      ))}
    </View>
  );
};

// --- Main Dashboard Screen ---
export default function DashboardScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#388E3C" barStyle="dark-content" />

      {/* Green Header */}
      <View style={styles.topGreen}>
        <Text style={styles.dashboardTitle}>Dashboard</Text>
        <Text style={styles.greeting}>Good Day, Sir</Text>
        <Text style={styles.date}>Friday, October 31, 2025</Text>
      </View>

      {/* Content */}
      <View style={styles.contentArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
          {/* METRICS */}
          <View style={styles.metricsRow}>
            <MetricCard iconName="currency-php" iconColor="#4CAF50" title="Total Sales Today" value="₱15,240" />
            <MetricCard iconName="clipboard-text-outline" iconColor="#2196F3" title="Total Transactions" value="117 Orders" />
          </View>
          <View style={styles.metricsRow}>
            <MetricCard iconName="alert-circle-outline" iconColor="#F44336" title="Low Stock Items" value="6 Items" isProductCount />
            <MetricCard iconName="account-lock-outline" iconColor="#FFC107" title="Employee Logins" value="13 Logins" />
          </View>

          {/* CHARTS */}
          <WeeklySalesChart />

          <BranchPerformanceChart
            branches={[
              { name: 'Branch 1', sales: 80, color: '#4CAF50', details: ['Spaghetti with Toasted Bread: 50', 'Fried Lumpia Chicken: 30'] },
              { name: 'Branch 2', sales: 65, color: '#2196F3', details: ['Spaghetti with Toasted Bread: 40', 'Lomi Pork Single: 25'] },
              { name: 'Branch 3', sales: 50, color: '#FFC107', details: ['Fried Lumpia Chicken: 35', 'Lomi Pork Single: 15'] },
            ]}
          />

          <TopSellingItems
            items={[
              { name: 'Spaghetti with Toasted Bread', quantity: 120 },
              { name: 'Fried Lumpia Chicken', quantity: 98 },
              { name: 'Lomi Pork Single', quantity: 76 },
            ]}
          />

          {/* NOTIFICATIONS */}
          <View style={styles.notificationsContainer}>
            <Text style={styles.sectionHeader}>Notifications</Text>
            <View style={styles.notificationList}>
              <Text style={styles.notificationItem}>• 6 items running low on stock</Text>
              <Text style={styles.notificationItem}>• 4 transactions voided</Text>
              <Text style={styles.notificationItem}>• Sales data synchronizing</Text>
            </View>
            <TouchableOpacity onPress={() => navigation.navigate("NotificationsTab")}>
              <Text style={styles.viewAll}>View All Notifications</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

// ----------------- STYLES -----------------
const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#f9f9f9' },
  topGreen: { 
    top: 0,
    left: 0,
    right: 0,
    height: 130,
    backgroundColor: '#388E3C',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },

  dashboardTitle: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  greeting: { fontSize: 18, color: 'white', marginTop: 5 },
  date: { fontSize: 14, color: '#e0e0e0' },
  contentArea: { flex: 1, backgroundColor: '#f9f9f9', paddingTop: 10 },
  metricsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10, marginBottom: 10 },
  card: { width: '48%', backgroundColor: 'white', borderRadius: 8, padding: 15, elevation: 2 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  cardTitle: { marginLeft: 6, fontSize: 12, color: '#666' },
  cardValue: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  cardValueLow: { fontSize: 24, fontWeight: 'bold', color: '#F44336' },
  chartContainer: { backgroundColor: 'white', borderRadius: 8, padding: 20, marginHorizontal: 10, marginVertical: 10, elevation: 2 },
  chartHeader: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  yAxis: { position: 'absolute', left: 20, top: 50, height: 100, justifyContent: 'space-between' },
  yLabel: { fontSize: 10, color: '#999' },
  barChartArea: { flexDirection: 'row', alignItems: 'flex-end', height: 120, paddingLeft: 40 },
  barWrapper: { flex: 1, alignItems: 'center' },
  bar: { width: 15, borderRadius: 3 },
  xAxisLabel: { fontSize: 10, marginTop: 5, color: '#666' },
  viewAll: { fontSize: 12, color: '#2196F3', textAlign: 'center', marginTop: 10 },
  notificationsContainer: { backgroundColor: 'white', borderRadius: 8, padding: 20, margin: 10, elevation: 2 },
  sectionHeader: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  notificationList: { marginBottom: 10 },
  notificationItem: { fontSize: 14, lineHeight: 24 },
  branchDetails: { marginTop: 5, backgroundColor: '#f1f1f1', borderRadius: 6, padding: 5 },
});
