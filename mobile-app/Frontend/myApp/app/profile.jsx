import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  StatusBar, 
  TouchableOpacity,
  Modal,
  ActivityIndicator
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const [confirmVisible, setConfirmVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    setConfirmVisible(false);
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      navigation.replace("Login");
    }, 1200);
  };

  return (
    <View style={[styles.safeContainer, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#388E3C" barStyle="dark-content" />

      {/* GREEN HEADER */}
      <View style={styles.topGreen}>
        <Text style={styles.profileTitle}>Profile</Text>
        <Text style={styles.greeting}>Account Details</Text>
        <Text style={styles.date}>Friday, October 31, 2025</Text>
      </View>

      {/* LOADING OVERLAY WHEN LOGGING OUT */}
      {loading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#ffffff" />
          <Text style={styles.loadingText}>Logging out...</Text>
        </View>
      )}

      {/* MAIN CONTENT */}
      <View style={styles.contentArea}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>

          {/* PROFILE CARD */}
          <View style={styles.profileCard}>
            <View style={styles.avatarWrapper}>
              <MaterialCommunityIcons name="account-circle" size={100} color="#4CAF50" />
            </View>

            <Text style={styles.name}>John Doe</Text>
            <Text style={styles.role}>Administrator</Text>
          </View>

          {/* INFO CARD */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionHeader}>Account Information</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Email:</Text>
              <Text style={styles.infoValue}>owner@email.com</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Phone:</Text>
              <Text style={styles.infoValue}>0912 345 6789</Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Date Joined:</Text>
              <Text style={styles.infoValue}>January 1, 2025</Text>
            </View>
          </View>

          {/* SETTINGS */}
          <View style={styles.sectionCard}>
            <View style={styles.settingsHeader}>
              <MaterialCommunityIcons name="cog-outline" size={22} color="#333" />
              <Text style={[styles.sectionHeader, { marginLeft: 6 }]}>App Settings</Text>
            </View>

            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => navigation.navigate("EditProfile")}
            >
              <Text style={styles.settingText}>Edit Profile</Text>
              <MaterialCommunityIcons name="pencil-outline" size={20} color="#333" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => navigation.navigate("ChangePassword")}
            >
              <Text style={styles.settingText}>Change Password</Text>
              <MaterialCommunityIcons name="lock-outline" size={20} color="#333" />
            </TouchableOpacity>

            {/* LOGOUT BUTTON WITH CONFIRMATION */}
            <TouchableOpacity 
              style={styles.settingItem}
              onPress={() => setConfirmVisible(true)}
            >
              <Text style={[styles.settingText, { color: '#F44336' }]}>Logout</Text>
              <MaterialCommunityIcons name="exit-to-app" size={20} color="#F44336" />
            </TouchableOpacity>
          </View>

        </ScrollView>
      </View>

      {/* LOGOUT CONFIRMATION MODAL */}
      <Modal
        transparent
        visible={confirmVisible}
        animationType="fade"
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Confirm Logout</Text>
            <Text style={styles.modalMessage}>Are you sure you want to logout?</Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalBtn, { backgroundColor: "#ccc" }]}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.modalBtnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.modalBtn, { backgroundColor: "#E53935" }]}
                onPress={handleLogout}
              >
                <Text style={[styles.modalBtnText, { color: '#fff' }]}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#f9f9f9',
  },

  topGreen: {
    backgroundColor: '#388E3C',
    padding: 25,
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  profileTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
  },
  greeting: {
    fontSize: 18,
    color: 'white',
    marginTop: 4,
  },
  date: {
    fontSize: 14,
    marginTop: 2,
    color: '#e0e0e0',
  },

  contentArea: {
    flex: 1,
    paddingTop: 10,
  },

  /* PROFILE CARD */
  profileCard: {
    backgroundColor: 'white',
    marginHorizontal: 10,
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
  },
  avatarWrapper: {
    marginBottom: 10,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  role: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },

  sectionCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    marginHorizontal: 10,
    marginTop: 15,
    elevation: 2,
  },

  sectionHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },

  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  infoLabel: {
    fontWeight: 'bold',
    marginRight: 6,
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    color: '#444',
  },

  settingsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
  },
  settingText: {
    fontSize: 16,
    color: '#333',
  },

  /* LOGOUT CONFIRMATION MODAL */
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalBox: {
    width: "80%",
    backgroundColor: "white",
    padding: 20,
    borderRadius: 14,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  modalMessage: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalBtn: {
    flex: 1,
    paddingVertical: 12,
    marginHorizontal: 5,
    borderRadius: 8,
    alignItems: "center",
  },
  modalBtnText: {
    fontSize: 16,
  },

  /* LOADING OVERLAY */
  loadingOverlay: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 999,
  },
  loadingText: {
    color: "#fff",
    marginTop: 10,
    fontSize: 16,
  },
});
