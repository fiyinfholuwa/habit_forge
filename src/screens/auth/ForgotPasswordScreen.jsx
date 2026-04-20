// src/screens/auth/ForgotPasswordScreen.jsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, StatusBar } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function ForgotPasswordScreen() {
  const navigation = useNavigation();
  const { forgotPassword } = useAuth();
  const { colors } = useTheme();
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!email) return Alert.alert('Error', 'Please enter your email');
    setIsLoading(true);
    const result = await forgotPassword(email);
    setIsLoading(false);
    if (result.success) Alert.alert('Success', result.message, [{ text: 'OK', onPress: () => navigation.navigate('Login') }]);
    else Alert.alert('Error', result.error);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={[styles.backText, { color: colors.primary }]}>← Back</Text></TouchableOpacity>
      <View style={styles.header}><Text style={[styles.title, { color: colors.text }]}>Forgot Password?</Text><Text style={[styles.subtitle, { color: colors.textSecondary }]}>Enter your email to receive a reset link</Text></View>
      <View style={styles.form}><View style={styles.inputContainer}><Text style={[styles.label, { color: colors.text }]}>Email Address</Text><TextInput style={[styles.input, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} placeholder="Enter your email" placeholderTextColor={colors.textSecondary} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" /></View>
      <TouchableOpacity style={[styles.submitButton, { backgroundColor: colors.primary }]} onPress={handleSubmit} disabled={isLoading}>{isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.submitButtonText}>Send Reset Link</Text>}</TouchableOpacity>
      <TouchableOpacity style={styles.loginLink} onPress={() => navigation.navigate('Login')}><Text style={[styles.loginText, { color: colors.primary }]}>Remember your password? Login</Text></TouchableOpacity></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 }, backButton: { marginTop: 60, marginBottom: 20 }, backText: { fontSize: 16, fontWeight: '500' }, header: { marginBottom: 48 }, title: { fontSize: 32, fontWeight: '700', marginBottom: 12 }, subtitle: { fontSize: 15, lineHeight: 22 }, form: { flex: 1 }, inputContainer: { marginBottom: 24 }, label: { fontSize: 14, fontWeight: '500', marginBottom: 8 }, input: { height: 52, borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, fontSize: 16 }, submitButton: { height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }, submitButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' }, loginLink: { alignItems: 'center' }, loginText: { fontSize: 15, fontWeight: '500' },
});