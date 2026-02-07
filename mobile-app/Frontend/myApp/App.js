// App.js
import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Screens
import LoginScreen from './app/login';
import DashboardScreen from './app/dashboard';
import ReportScreen from './app/reports';
import InventoryScreen from './app/inventorysummary';
import NotificationScreen from './app/notification';
import ProfileScreen from './app/profile';

// NEW SCREENS YOU WILL CREATE
import EditProfileScreen from './app/EditProfileScreen';
import ChangePasswordScreen from './app/ChangePasswordScreen';
import LowStockDetailsScreen from './app/LowStockDetailsScreen';
import CriticalStockDetailsScreen from './app/CriticalStockDetailsScreen';
import VoidedTransactionsScreen from './app/VoidTransactionScreem';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/* -------------------------------------------------------
    1. PROFILE STACK
--------------------------------------------------------- */
function ProfileStack() {
  const ProfileStackNav = createNativeStackNavigator();

  return (
    <ProfileStackNav.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStackNav.Screen name="ProfileMain" component={ProfileScreen} />
      <ProfileStackNav.Screen name="EditProfile" component={EditProfileScreen} />
      <ProfileStackNav.Screen name="ChangePassword" component={ChangePasswordScreen} />
    </ProfileStackNav.Navigator>
  );
}

/* -------------------------------------------------------
    2. INVENTORY STACK (NEW)
--------------------------------------------------------- */
function InventoryStack() {
  const InventoryStackNav = createNativeStackNavigator();

  return (
    <InventoryStackNav.Navigator screenOptions={{ headerShown: false }}>
      <InventoryStackNav.Screen name="InventoryHome" component={InventoryScreen} />
      <InventoryStackNav.Screen name="LowStockDetails" component={LowStockDetailsScreen} />
      <InventoryStackNav.Screen name="CriticalStockDetails" component={CriticalStockDetailsScreen} />
    </InventoryStackNav.Navigator>
  );
}

function NotificationsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="NotificationsMain" component={NotificationScreen} />
      <Stack.Screen name="VoidedTransactions" component={VoidedTransactionsScreen} />
    </Stack.Navigator>
  );
}



/* -------------------------------------------------------
    3. BOTTOM TAB NAVIGATOR
--------------------------------------------------------- */
function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="HomeTab"
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#388E3C',
          borderTopWidth: 0,
          height: 70,
          paddingBottom: 5,
          paddingTop: 5,
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: '#C8E6C9',
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="home-outline" color={color} size={30} />
          ),
        }}
      />

      <Tab.Screen
        name="AnalyticsTab"
        component={ReportScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="chart-line-variant" color={color} size={30} />
          ),
        }}
      />

      <Tab.Screen
        name="InventoryTab"
        component={InventoryStack} // <-- Use Stack here
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="cube-outline" color={color} size={30} />
          ),
        }}
      />

      <Tab.Screen
        name="NotificationsTab"
        component={NotificationsStack}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="bell-outline" color={color} size={30} />
          ),
        }}
      />

      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialCommunityIcons name="account-circle-outline" color={color} size={30} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

/* -------------------------------------------------------
    4. LOGIN → MAIN TABS STACK
--------------------------------------------------------- */
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

/* -------------------------------------------------------
    5. Placeholder styles
--------------------------------------------------------- */
const tabStyles = StyleSheet.create({
  placeholderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
