// src/screens/auth/RegisterScreen.jsx
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function RegisterScreen() {
  const navigation = useNavigation();
  const { register } = useAuth();
  const { colors } = useTheme();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    if (!name || !email || !password || !confirmPassword) return Alert.alert('Error', 'Please fill in all fields');
    if (password.length < 6) return Alert.alert('Error', 'Password must be at least 6 characters');
    if (password !== confirmPassword) return Alert.alert('Error', 'Passwords do not match');
    setIsLoading(true);
    const result = await register(name, email, password);
    setIsLoading(false);
    if (!result.success) Alert.alert('Registration Failed', result.error);
    else navigation.navigate('OtpVerification', { email });
  };

  return (
    <KeyboardAvoidingView 
      style={[styles.container, { backgroundColor: colors.background }]} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
                <View style={styles.header}>
                  <View style={styles.logoContainer}>
                    <Image source={require('../../../assets/images/logo.png')} // Update this path to your logo
                      style={styles.logoImage}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Let The Journey Start Here.</Text>
                </View>
        <View style={styles.form}>
          {/* Full Name Input */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Full Name</Text>
            </View>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <Ionicons name="person-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput 
                style={[styles.input, { color: colors.text }]} 
                placeholder="Enter your full name" 
                placeholderTextColor={colors.textSecondary} 
                value={name} 
                onChangeText={setName}
              />
              {name !== '' && (
                <TouchableOpacity onPress={() => setName('')}>
                  <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Email</Text>
            </View>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <Ionicons name="mail-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput 
                style={[styles.input, { color: colors.text }]} 
                placeholder="Enter your email" 
                placeholderTextColor={colors.textSecondary} 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address" 
                autoCapitalize="none"
              />
              {email !== '' && (
                <TouchableOpacity onPress={() => setEmail('')}>
                  <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Password</Text>
            </View>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <Ionicons name="lock-closed-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput 
                style={[styles.input, { color: colors.text }]} 
                placeholder="Create a password (min. 6 characters)" 
                placeholderTextColor={colors.textSecondary} 
                value={password} 
                onChangeText={setPassword} 
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-off-outline" : "eye-outline"} 
                  size={20} 
                  color={colors.textSecondary} 
                />
              </TouchableOpacity>
            </View>
            {password.length > 0 && password.length < 6 && (
              <Text style={[styles.passwordHint, { color: '#FF6B6B' }]}>
                <Ionicons name="alert-circle-outline" size={14} /> Password must be at least 6 characters
              </Text>
            )}
            {password.length >= 6 && (
              <Text style={[styles.passwordHint, { color: '#4CAF50' }]}>
                <Ionicons name="checkmark-circle-outline" size={14} /> Strong password
              </Text>
            )}
          </View>

          {/* Confirm Password Input */}
          <View style={styles.inputContainer}>
            <View style={styles.labelContainer}>
              <Text style={[styles.label, { color: colors.text }]}>Confirm Password</Text>
            </View>
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.card }]}>
              <Ionicons name="checkmark-done-outline" size={20} color={colors.textSecondary} style={styles.inputIcon} />
              <TextInput 
                style={[styles.input, { color: colors.text }]} 
                placeholder="Confirm your password" 
                placeholderTextColor={colors.textSecondary} 
                value={confirmPassword} 
                onChangeText={setConfirmPassword} 
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                <Ionicons 
                  name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} 
                  size={20} 
                  color={colors.textSecondary} 
                />
              </TouchableOpacity>
            </View>
            {confirmPassword !== '' && password !== confirmPassword && (
              <Text style={[styles.passwordHint, { color: '#FF6B6B' }]}>
                <Ionicons name="close-circle-outline" size={14} /> Passwords do not match
              </Text>
            )}
            {confirmPassword !== '' && password === confirmPassword && password.length >= 6 && (
              <Text style={[styles.passwordHint, { color: '#4CAF50' }]}>
                <Ionicons name="checkmark-circle-outline" size={14} /> Passwords match
              </Text>
            )}
          </View>

          {/* Register Button */}
          <TouchableOpacity 
            style={[styles.registerButton, { backgroundColor: colors.primary }]} 
            onPress={handleRegister} 
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <>
                <Text style={styles.registerButtonText}>Sign Up</Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </>
            )}
          </TouchableOpacity>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={[styles.loginText, { color: colors.textSecondary }]}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={[styles.loginLink, { color: colors.primary }]}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1 
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: { 
    alignItems: 'center', 
    marginTop: 40, 
    marginBottom: 32 
  },
  iconHeader: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(0,0,0,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },

  header: { 
    alignItems: 'center', 
    marginTop: 60, 
    marginBottom: 40 
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    overflow: 'hidden',
  },
  logoImage: {
    width: 100,
    height: 100,
  },
  logo: { 
    fontSize: 32, 
    fontWeight: '700', 
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  subtitle: { 
    fontSize: 15,
    opacity: 0.8,
  },
  form: { 
    paddingHorizontal: 24 
  },
  inputContainer: { 
    marginBottom: 20 
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  label: { 
    fontSize: 14, 
    fontWeight: '600',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 0,
  },
  passwordHint: {
    fontSize: 12,
    marginTop: 6,
    marginLeft: 4,
  },
  registerButton: { 
    height: 52, 
    borderRadius: 12, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginTop: 20, 
    marginBottom: 20,
    flexDirection: 'row',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  registerButtonText: { 
    color: '#FFFFFF', 
    fontSize: 18, 
    fontWeight: '600' 
  },
  loginContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center', 
    marginBottom: 30 
  },
  loginText: { 
    fontSize: 15,
  },
  loginLink: { 
    fontSize: 15, 
    fontWeight: '700' 
  },
});