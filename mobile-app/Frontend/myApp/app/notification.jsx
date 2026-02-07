import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  StatusBar, 
  TouchableOpacity 
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

// --- Notification Card (Top Metric Alerts) ---
const NotificationCard = ({ iconName, iconColor, title, value, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress}>
    <View style={styles.cardHeader}>
      <MaterialCommunityIcons name={iconName} size={20} color={iconColor} />
      <Text style={styles.cardTitle}>{title}</Text>
    </View>
    <Text style={[styles.cardValue, { color: iconColor }]}>{value}</Text>
  </TouchableOpacity>
);


export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  // Track which notification is expanded
  const [expandedIndex, setExpandedIndex] = useState(null);

  // Example notification data
  const generalNotifications = [
    {
      title: "6 Low Stock Items",
      details: [
        "Tomatoes - 2 kg left",
        "Potatoes - 5 kg left",
        "Onions - 1 kg left",
        "Carrots - 3 kg left",
        "Chicken - 1 kg left",
        "Rice - 1 kg left",
      ],
    },
    {
      title: "4 Voided Transactions",
      details: [
        "Transaction #1234",
        "Transaction #1256",
        "Transaction #1289",
        "Transaction #1302",
      ],
    },
    {
      title: "Sales Data Sync",
      details: [
        "Last sync: Oct 30, 2025, 10:00 PM",
        "Pending updates: 12 records",
      ],
    },
  ];

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#388E3C" barStyle="dark-content" />

      {/* Top Green Header */}
      <View style={styles.topGreen}>
        <Text style={styles.dashboardTitle}>Notifications</Text>
        <Text style={styles.greeting}>Stay Updated</Text>
        <Text style={styles.date}>Friday, October 31, 2025</Text>
      </View>

      {/* Content Area */}
      <View style={styles.contentArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>

          {/* IMPORTANT NOTICES */}
          <Text style={[styles.sectionHeader, { paddingLeft: 10, marginTop: 10 }]}>Important Alerts</Text>
          <View style={styles.metricsRow}>
            <NotificationCard
              iconName="alert-circle-outline"
              iconColor="#F44336"
              title="Low Stock Items"
              value="6 Items"
              onPress={() => navigation.navigate("InventoryTab")}
            />
            <NotificationCard
              iconName="cancel"
              iconColor="#FF9800"
              title="Voided Transactions"
              value="4 Void Trans"
              onPress={() => navigation.navigate("VoidedTransactions")}
            />
          </View>

          {/* GENERAL NOTIFICATIONS */}
          <View style={styles.notificationsContainer}>
            <Text style={styles.sectionHeader}>General Notifications</Text>
            {generalNotifications.map((notification, index) => (
              <View key={index} style={styles.notificationBox}>
                <TouchableOpacity
                  onPress={() =>
                    setExpandedIndex(expandedIndex === index ? null : index)
                  }
                  style={styles.notificationHeader}
                >
                  <Text style={styles.notificationTitle}>{notification.title}</Text>
                  <MaterialCommunityIcons
                    name={expandedIndex === index ? "chevron-up" : "chevron-down"}
                    size={24}
                    color="#388E3C"
                  />
                </TouchableOpacity>

                {expandedIndex === index && (
                  <View style={styles.notificationDetails}>
                    {notification.details.map((item, idx) => (
                      <Text key={idx} style={styles.notificationDetailItem}>
                        • {item}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </View>
  );
}

// ----------------- STYLES -----------------
const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },

  topGreen: {
    backgroundColor: '#388E3C',
    padding: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },

  dashboardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  greeting: {
    fontSize: 18,
    color: 'white',
    marginTop: 5,
  },
  date: {
    fontSize: 14,
    color: '#e0e0e0',
  },

  contentArea: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    paddingTop: 10,
  },

  metricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginBottom: 10,
  },

  card: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  cardTitle: {
    marginLeft: 6,
    fontSize: 12,
    color: '#666',
  },
  cardValue: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  notificationsContainer: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    margin: 10,
    elevation: 2,
  },

  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  notificationBox: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingVertical: 10,
  },

  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },

  notificationDetails: {
    marginTop: 8,
    paddingLeft: 10,
  },

  notificationDetailItem: {
    fontSize: 14,
    lineHeight: 22,
    color: '#555',
  },
});
