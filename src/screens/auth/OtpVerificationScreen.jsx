// src/screens/auth/OtpVerificationScreen.jsx
import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Alert, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function OtpVerificationScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { verifyOtp } = useAuth();
  const { colors } = useTheme();
  const { email } = route.params;
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => setTimer(prev => prev - 1), 1000);
      return () => clearInterval(interval);
    } else setCanResend(true);
  }, [timer]);

  const handleOtpChange = (text, index) => {
    if (text.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);
    if (text && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) inputRefs.current[index - 1]?.focus();
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) return Alert.alert('Error', 'Please enter the 6-digit code');
    setIsLoading(true);
    const result = await verifyOtp(email, otpString);
    setIsLoading(false);
    if (result.success) Alert.alert('Success', 'Email verified!', [{ text: 'OK', onPress: () => navigation.navigate('Login') }]);
    else Alert.alert('Verification Failed', result.error);
  };

  const handleResend = async () => {
    if (!canResend) return;
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setTimer(60);
    setCanResend(false);
    Alert.alert('Code Resent', 'A new code has been sent');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}><Text style={[styles.backText, { color: colors.primary }]}>← Back</Text></TouchableOpacity>
      <View style={styles.header}><Text style={[styles.title, { color: colors.text }]}>Verify Your Email</Text><Text style={[styles.subtitle, { color: colors.textSecondary }]}>We've sent a code to</Text><Text style={[styles.email, { color: colors.primary }]}>{email}</Text></View>
      <View style={styles.otpContainer}>{otp.map((digit, index) => (<TextInput key={index} ref={ref => inputRefs.current[index] = ref} style={[styles.otpInput, { backgroundColor: colors.card, borderColor: colors.border, color: colors.text }]} value={digit} onChangeText={text => handleOtpChange(text, index)} onKeyPress={e => handleKeyPress(e, index)} keyboardType="number-pad" maxLength={1} textAlign="center" />))}</View>
      <TouchableOpacity style={[styles.verifyButton, { backgroundColor: colors.primary }]} onPress={handleVerify} disabled={isLoading}>{isLoading ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.verifyButtonText}>Verify</Text>}</TouchableOpacity>
      <View style={styles.resendContainer}><Text style={[styles.resendText, { color: colors.textSecondary }]}>Didn't receive the code? </Text>{canResend ? <TouchableOpacity onPress={handleResend}><Text style={[styles.resendLink, { color: colors.primary }]}>Resend</Text></TouchableOpacity> : <Text style={[styles.timerText, { color: colors.textSecondary }]}>Resend in {timer}s</Text>}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24 }, backButton: { marginTop: 60, marginBottom: 20 }, backText: { fontSize: 16, fontWeight: '500' }, header: { alignItems: 'center', marginBottom: 48 }, title: { fontSize: 28, fontWeight: '700', marginBottom: 12 }, subtitle: { fontSize: 15, textAlign: 'center' }, email: { fontSize: 16, fontWeight: '600', marginTop: 8 }, otpContainer: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 }, otpInput: { width: 50, height: 60, borderWidth: 1, borderRadius: 12, fontSize: 24, fontWeight: '600' }, verifyButton: { height: 52, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 20 }, verifyButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' }, resendContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }, resendText: { fontSize: 14 }, resendLink: { fontSize: 14, fontWeight: '600' }, timerText: { fontSize: 14 },
});