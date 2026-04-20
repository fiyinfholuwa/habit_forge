// src/screens/auth/ResetPasswordScreen.jsx
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { ActivityIndicator, Alert, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function ResetPasswordScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { resetPassword } = useAuth();
  const { colors } = useTheme();
  const { token } = route.params;
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async () => {
    if (!password || !confirmPassword) return Alert.alert('Error', 'Please fill in all fields');
    if (password.length < 6) return Alert.alert('Error', 'Password must be at least 6 characters');
    if (password !== confirmPassword) return Alert.alert('Error', 'Passwords do not match');
    setIsLoading(true);
    const result = await resetPassword(token, password);
    setIsLoading(false);
    if (result.success) Alert.alert('Success', 'Password reset successful!', [{ text: 'Login', onPress: () => navigation.navigate('Login') }]);
    else Alert.alert('Error', result.error);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={[styles.backText, { color: colors.primary }]}>← Back</Text></TouchableOpacity>
      <View style={styles.header}><Text style={[styles.title, { color: colors.text }]}>Create New Password</Text><Text style={[styles.subtitle, { color: colors.textSecondary }]}>Enter your new password</Text></View>
      <View style={styles.form}>
        <View style={styles.inputContainer}><Text style={[styles.label, { color: colors.text }]}>New Password</Text><View style={styles.passwordContainer}><TextInput style={[styles.passwordInput, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} placeholder="Enter new password" placeholderTextColor={colors.textSecondary} value={password} onChangeText={setPassword} secureTextEntry={!showPassword} /><TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(!showPassword)}><Text style={{ color: colors.textSecondary }}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text></TouchableOpacity></View></View>
        <View style={styles.inputContainer}><Text style={[styles.label, { color: colors.text }]}>Confirm Password</Text><View style={styles.passwordContainer}><TextInput style={[styles.passwordInput, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} placeholder="Confirm new password" placeholderTextColor={colors.textSecondary} value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry={!showPassword} /><TouchableOpacity style={styles.eyeButton} onPress={() => setShowPassword(!showPassword)}><Text style={{ color: colors.textSecondary }}>{showPassword ? '👁️' : '👁️‍🗨️'}</Text></TouchableOpacity></View></View>
        <TouchableOpacity style={[styles.submitButton, { backgroundColor: colors.primary }]} onPress={handleSubmit} disabled={isLoading}>{isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.submitButtonText}>Reset Password</Text>}</TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 }, backButton: { marginTop: 60, marginBottom: 20 }, backText: { fontSize: 16, fontWeight: '500' }, header: { marginBottom: 48 }, title: { fontSize: 32, fontWeight: '700', marginBottom: 12 }, subtitle: { fontSize: 15, lineHeight: 22 }, form: { flex: 1 }, inputContainer: { marginBottom: 24 }, label: { fontSize: 14, fontWeight: '500', marginBottom: 8 }, passwordContainer: { position: 'relative' }, passwordInput: { height: 52, borderWidth: 1, borderRadius: 12, paddingHorizontal: 16, fontSize: 16, paddingRight: 50 }, eyeButton: { position: 'absolute', right: 16, top: 14 }, submitButton: { height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginTop: 20 }, submitButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
});