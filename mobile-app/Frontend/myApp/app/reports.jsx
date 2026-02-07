import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

// --- Reusable Sales Chart Component ---
const SalesChart = ({ title, data, maxValue }) => (
  <View style={chartStyles.chartContainer}>
    <Text style={chartStyles.chartHeader}>{title}</Text>

    {/* Y-Axis Labels */}
    <View style={chartStyles.yAxis}>
      <Text style={chartStyles.yLabel}>P40k</Text>
      <Text style={chartStyles.yLabel}>P20k</Text>
      <Text style={chartStyles.yLabel}>P0</Text>
    </View>

    {/* Bar Chart */}
    <View style={chartStyles.barChartArea}>
      {data.map((item, index) => (
        <View key={index} style={chartStyles.barWrapper}>
          <View
            style={[
              chartStyles.bar,
              { height: (item.value / maxValue) * 100, backgroundColor: '#4CAF50' }
            ]}
          />
          <Text style={chartStyles.xAxisLabel}>{item.day}</Text>
        </View>
      ))}
    </View>

    <Text style={chartStyles.viewAll}>View Statistics</Text>
  </View>
);

// --- Most Sold Items List ---
const MostSoldItems = ({ items }) => (
  <View style={chartStyles.overviewCard}>
    <Text style={chartStyles.chartHeader}>Most Sold Items</Text>
    {items.map((item, index) => (
      <Text key={index} style={chartStyles.overviewText}>
        • {item.name} - {item.quantity} sold
      </Text>
    ))}
  </View>
);

// --- Branch Comparison Graph ---
const BranchComparison = ({ branches }) => (
  <View style={chartStyles.chartContainer}>
    <Text style={chartStyles.chartHeader}>Branch Comparison</Text>
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 10 }}>
      {branches.map((branch, index) => (
        <View key={index} style={{ alignItems: 'center' }}>
          <View
            style={{
              width: 20,
              height: (branch.sales / 100) * 120, // scale to 120px height
              backgroundColor: branch.color,
              borderRadius: 5,
              marginBottom: 5,
            }}
          />
          <Text style={{ fontSize: 10 }}>{branch.name}</Text>
        </View>
      ))}
    </View>
  </View>
);

// ------------ MAIN REPORTS SCREEN ---------------
export default function ReportsScreen() {
  const insets = useSafeAreaInsets();

  const dailyData = [
    { day: 'M', value: 15 }, { day: 'T', value: 18 }, { day: 'W', value: 25 },
    { day: 'T', value: 30 }, { day: 'F', value: 20 }, { day: 'S', value: 10 }, { day: 'S', value: 5 },
  ];
  const weeklyData = [
    { day: 'M', value: 10 }, { day: 'T', value: 15 }, { day: 'W', value: 20 },
    { day: 'T', value: 28 }, { day: 'F', value: 22 }, { day: 'S', value: 12 }, { day: 'S', value: 7 },
  ];
  const monthlyData = [
    { day: 'M', value: 8 }, { day: 'T', value: 12 }, { day: 'W', value: 18 },
    { day: 'T', value: 25 }, { day: 'F', value: 15 }, { day: 'S', value: 8 }, { day: 'S', value: 3 },
  ];

  const maxValue = 30;

  const mostSoldItems = [
    { name: 'Spaghetti with Toasted Bread', quantity: 120 },
    { name: 'Fried Lumpia Chicken', quantity: 98 },
    { name: 'Lomi Pork Single', quantity: 76 },
  ];

  const branchData = [
    { name: 'Branch 1', sales: 80, color: '#4CAF50' },
    { name: 'Branch 2', sales: 65, color: '#2196F3' },
    { name: 'Branch 3', sales: 50, color: '#FFC107' },
  ];

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#388E3C" barStyle="dark-content" />

      {/* TOP GREEN BACKGROUND */}
      <View style={styles.topGreen}>
        <Text style={styles.reportsTitle}>Reports</Text>
        <Text style={styles.headerSubtitle}>Sales & Inventory Overview</Text>
        <Text style={styles.date}>Friday, October 31, 2025</Text>
      </View>

      <View style={styles.contentArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Existing Graphs */}
          <SalesChart title="Daily Sales Overview" data={dailyData} maxValue={maxValue} />
          <SalesChart title="Weekly Sales Overview" data={weeklyData} maxValue={maxValue} />
          <SalesChart title="Monthly Sales Overview" data={monthlyData} maxValue={maxValue} />

          {/* New Sections */}
          <MostSoldItems items={mostSoldItems} />
          <BranchComparison branches={branchData} />

          <View style={{ height: 50 }} />
        </ScrollView>
      </View>
    </View>
  );
}

// ----------- FIXED STYLES ----------------
const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#f9f9f9' },
  topGreen: {
    backgroundColor: '#388E3C',
    padding: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  reportsTitle: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center' },
  contentArea: { flex: 1, backgroundColor: '#f9f9f9', paddingTop: 10 },
  headerSubtitle: { fontSize: 18, color: 'white', marginTop: 4 },
  date: { fontSize: 14, color: '#e0e0e0', marginTop: 2 },
});

// Chart and card styles
const chartStyles = StyleSheet.create({
  chartContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 20,
    marginHorizontal: 10,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  chartHeader: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  yAxis: { position: 'absolute', left: 10, top: 50, height: 100, justifyContent: 'space-between' },
  yLabel: { fontSize: 10, color: '#999' },
  barChartArea: { flexDirection: 'row', alignItems: 'flex-end', height: 120, paddingLeft: 40, marginBottom: 5 },
  barWrapper: { flex: 1, alignItems: 'center' },
  bar: { width: 15, borderRadius: 3 },
  xAxisLabel: { fontSize: 10, marginTop: 5, color: '#666' },
  viewAll: { fontSize: 12, color: '#2196F3', textAlign: 'center', marginTop: 10 },
  overviewCard: { backgroundColor: 'white', borderRadius: 12, padding: 20, elevation: 2, marginHorizontal: 10, marginBottom: 10 },
  overviewText: { fontSize: 14, lineHeight: 24, color: '#333' },
});
