import React, { useState, useEffect } from 'react';
import axios from "axios";
import { 
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Image,
  StatusBar,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import PrimaryButton from '../src/components/PrimaryButton';
import colors from '../src/styles/color';

// Eye Icon Components
const EyeOpenIcon = () => (
  <View style={iconStyles.eyeContainer}>
    <View style={iconStyles.eyeOuter}>
      <View style={iconStyles.eyeInner} />
    </View>
  </View>
);

const EyeClosedIcon = () => (
  <View style={iconStyles.eyeContainer}>
    <View style={iconStyles.eyeOuter}>
      <View style={iconStyles.eyeInner} />
    </View>
    <View style={iconStyles.slash} />
  </View>
);

const iconStyles = StyleSheet.create({
  eyeContainer: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  eyeOuter: {
    width: 22,
    height: 14,
    borderWidth: 2,
    borderColor: '#6B7280',
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eyeInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#6B7280',
  },
  slash: {
    position: 'absolute',
    width: 26,
    height: 2,
    backgroundColor: '#6B7280',
    transform: [{ rotate: '45deg' }],
  },
});

// Custom Input Field with Password Toggle
const InputFieldWithToggle = ({ 
  label, 
  value, 
  onChangeText, 
  placeholder, 
  secure = false,
  autoCapitalize = 'sentences'
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={inputStyles.container}>
      <Text style={inputStyles.label}>{label}</Text>
      <View style={inputStyles.inputWrapper}>
        <TextInput
          style={inputStyles.input}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secure && !isPasswordVisible}
          autoCapitalize={autoCapitalize}
        />
        {secure && (
          <TouchableOpacity 
            style={inputStyles.eyeButton}
            onPress={() => setIsPasswordVisible(!isPasswordVisible)}
            activeOpacity={0.7}
          >
            {isPasswordVisible ? <EyeOpenIcon /> : <EyeClosedIcon />}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const inputStyles = StyleSheet.create({
  container: {
    marginBottom: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  inputWrapper: {
    position: 'relative',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    height: 56,
    backgroundColor: '#F9FAFB',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingRight: 50,
    fontSize: 16,
    color: '#111827',
    borderWidth: 1.5,
    borderColor: '#E5E7EB',
  },
  eyeButton: {
    position: 'absolute',
    right: 16,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default function LoginScreen() {
  const navigation = useNavigation();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Animation values
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(50))[0];
  const logoScaleAnim = useState(new Animated.Value(0))[0];
  const logoRotateAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    // Staggered entrance animations
    Animated.sequence([
      Animated.spring(logoScaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(logoRotateAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  }, []);

  const showError = (message) => {
    setErrorMsg(message);

    Animated.sequence([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.delay(2500),
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setErrorMsg('');
    });
  };

  const handleLogin = async () => {
    if (!username || !password) {
      showError("Please fill in all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post("http://10.42.131.201:5200/api/auth/login", {
        username,
        password,
        platform: "mobile",
      });

      setLoading(false);

      console.log("Login success:", response.data);

      navigation.replace("MainTabs");

    } catch (error) {
      setLoading(false);

      if (error.response) {
        showError(error.response.data.message || "Login failed");  
      } else {
        showError("Network error");
      }
    }
  };


  const logoRotate = logoRotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <StatusBar 
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
        translucent={false}
      />

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
        style={styles.scrollView}
      >
        {/* Modern Header with Animated Logo */}
        <Animated.View 
          style={[
            styles.headerArea,
            {
              transform: [
                { scale: logoScaleAnim },
                { rotate: logoRotate },
              ],
              opacity: logoScaleAnim,
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <Image
              source={require('../assets/food-hero.jpg')}
              style={styles.heroImage}
            />
            <View style={styles.logoBadge}>
              <Text style={styles.badgeText}>✓</Text>
            </View>
          </View>
        </Animated.View>

        {/* Brand Title */}
        <Animated.View 
          style={[
            styles.brandContainer,
            { 
              opacity: logoScaleAnim,
              transform: [{ translateY: slideAnim }] 
            }
          ]}
        >
          <Text style={styles.appTitle}>Food Paradise</Text>
          <Text style={styles.slogan}>Good Food, Good Mood</Text>
        </Animated.View>

        {/* Modern Form Container */}
        <Animated.View 
          style={[
            styles.formContainer,
            {
              opacity: logoScaleAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.formHeader}>
            <Text style={styles.title}>Welcome!</Text>
            <Text style={styles.subtitle}>Log in to continue</Text>
          </View>

          <View style={styles.inputWrapper}>
            <InputFieldWithToggle 
              label="Username" 
              value={username} 
              onChangeText={setUsername}
              placeholder="Enter your username"
              autoCapitalize="none"
            />
            
            <InputFieldWithToggle 
              label="Password" 
              secure 
              value={password} 
              onChangeText={setPassword}
              placeholder="Enter your password"
            />
          </View>

          <TouchableOpacity 
            style={styles.forgotPasswordContainer}
            activeOpacity={0.7}
          >
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>

          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.primaryGreen} />
              <Text style={styles.loadingText}>Signing in...</Text>
            </View>
          ) : (
            <PrimaryButton title="Log In" onPress={handleLogin} />
          )}
        </Animated.View>

        {/* Animated Error Toast */}
        {errorMsg ? (
          <Animated.View 
            style={[
              styles.errorToast, 
              { 
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
                    }),
                  },
                  {
                    scale: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.9, 1],
                    }),
                  },
                ],
              }
            ]}
          >
            <View style={styles.errorContent}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorText}>{errorMsg}</Text>
            </View>
          </Animated.View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
  },
  scrollView: {
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 30,
    backgroundColor: '#FFFFFF',
  },

  // Header & Logo Styles
  headerArea: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: colors.primaryGreen,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 3,
    borderColor: '#F8F8F8',
    position: 'relative',
  },
  heroImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  logoBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primaryGreen,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Brand Styles
  brandContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  appTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.primaryGreen,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  slogan: {
    color: '#9CA3AF',
    fontSize: 15,
    fontWeight: '500',
    letterSpacing: 0.3,
  },

  // Form Styles
  formContainer: {
    flex: 1,
  },
  formHeader: {
    marginBottom: 28,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '400',
  },

  // Input Styles
  inputWrapper: {
    marginBottom: 16,
    gap: 16,
  },

  // Forgot Password
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  forgotPassword: {
    color: colors.primaryGreen,
    fontSize: 14,
    fontWeight: '600',
  },

  // Loading State
  loadingContainer: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
    marginBottom: 20,
  },
  loadingText: {
    marginTop: 8,
    color: colors.primaryGreen,
    fontSize: 14,
    fontWeight: '600',
  },

  // Error Toast
  errorToast: {
    position: 'absolute',
    bottom: 100,
    left: 24,
    right: 24,
    backgroundColor: '#EF4444',
    borderRadius: 16,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  errorContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
  },
  errorIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  errorText: {
    flex: 1,
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 15,
  },
});