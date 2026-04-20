// src/screens/premium/PremiumScreen.jsx
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function PremiumScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { upgradeToPremium } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState('monthly');

  const plans = {
    monthly: { 
      name: 'Monthly', 
      features: ['Unlimited habits', 'Advanced analytics', 'Custom themes', 'Priority support'] 
    },
    yearly: { 
      name: 'Yearly', 
      features: ['Unlimited habits', 'Advanced analytics', 'Custom themes', 'Priority support', 'Exclusive challenges', 'Monthly coaching call', 'Best value'] 
    },
    lifetime: { 
      name: 'Lifetime', 
      features: ['All features forever', 'Future updates free', 'Lifetime support', 'Exclusive badge', 'Name in credits'] 
    },
  };

  const handleNotify = () => {
    Alert.alert(
      'Get Notified!', 
      'We\'ll let you know when premium features are ready. Enter your email to get notified.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Notify Me', onPress: () => Alert.alert('Success', 'You\'ll be notified when premium launches!') }
      ]
    );
  };

  const FeatureItem = ({ feature }) => (
    <View style={styles.featureItem}>
      <MaterialCommunityIcons name="check-circle" size={18} color={colors.primary} />
      <Text style={[styles.featureText, { color: colors.text }]}>{feature}</Text>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Premium</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Hero Section */}
        <View style={styles.heroSection}>
          <LinearGradient
            colors={[colors.primary, colors.primary + '80']}
            style={styles.heroGradient}
          >
            <MaterialCommunityIcons name="crown" size={48} color="#FFFFFF" />
            <Text style={styles.heroTitle}>Premium Coming Soon</Text>
            <Text style={styles.heroSubtitle}>
              Unlock amazing features to supercharge your habit journey
            </Text>
          </LinearGradient>
        </View>

        {/* Coming Soon Banner */}
        <LinearGradient
          colors={[colors.primary + '20', colors.primary + '05']}
          style={styles.comingSoonBanner}
        >
          <MaterialCommunityIcons name="rocket" size={28} color={colors.primary} />
          <View style={styles.comingSoonText}>
            <Text style={[styles.comingSoonTitle, { color: colors.primary }]}>Under Development</Text>
            <Text style={[styles.comingSoonSubtitle, { color: colors.textSecondary }]}>
              We're working hard to bring you these amazing features
            </Text>
          </View>
        </LinearGradient>

        {/* Plan Cards (No Prices) */}
        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>
          Premium Plans (Coming Soon)
        </Text>
        
        {Object.entries(plans).map(([key, plan]) => (
          <View 
            key={key} 
            style={[
              styles.planCard, 
              { 
                backgroundColor: colors.card, 
                borderColor: selectedPlan === key ? colors.primary : colors.border,
              },
              selectedPlan === key && styles.selectedPlan
            ]} 
          >
            {key === 'yearly' && (
              <View style={[styles.popularBadge, { backgroundColor: colors.primary }]}>
                <Text style={styles.popularText}>Popular</Text>
              </View>
            )}
            
            <View style={styles.planHeader}>
              <Text style={[styles.planName, { color: colors.text }]}>{plan.name}</Text>
              {key === 'lifetime' && (
                <View style={styles.bestValueBadge}>
                  <Text style={styles.bestValueText}>Best Value</Text>
                </View>
              )}
            </View>
            
            <View style={styles.pricePlaceholder}>
              <MaterialCommunityIcons name="lock" size={16} color={colors.textSecondary} />
              <Text style={[styles.pricePlaceholderText, { color: colors.textSecondary }]}>
                Pricing coming soon
              </Text>
            </View>
            
            <View style={styles.featuresList}>
              {plan.features.map((feature, idx) => (
                <FeatureItem key={idx} feature={feature} />
              ))}
            </View>
          </View>
        ))}

        {/* Notify Button */}
        <TouchableOpacity 
          style={[styles.notifyButton, { backgroundColor: colors.primary }]} 
          onPress={handleNotify}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="bell" size={20} color="#FFFFFF" />
          <Text style={styles.notifyButtonText}>Notify Me When Ready</Text>
        </TouchableOpacity>

        {/* Features Preview Grid */}
        <View style={styles.previewSection}>
          <Text style={[styles.previewTitle, { color: colors.text }]}>What's Coming in Premium?</Text>
          
          <View style={styles.previewGrid}>
            <View style={[styles.previewItem, { backgroundColor: colors.card }]}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.previewIconContainer}
              >
                <MaterialCommunityIcons name="chart-line" size={24} color={colors.primary} />
              </LinearGradient>
              <Text style={[styles.previewItemTitle, { color: colors.text }]}>Advanced Analytics</Text>
              <Text style={[styles.previewItemDesc, { color: colors.textSecondary }]}>
                Deep insights into your habits
              </Text>
            </View>

            <View style={[styles.previewItem, { backgroundColor: colors.card }]}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.previewIconContainer}
              >
                <MaterialCommunityIcons name="theme-light-dark" size={24} color={colors.primary} />
              </LinearGradient>
              <Text style={[styles.previewItemTitle, { color: colors.text }]}>Custom Themes</Text>
              <Text style={[styles.previewItemDesc, { color: colors.textSecondary }]}>
                Personalize your experience
              </Text>
            </View>

            <View style={[styles.previewItem, { backgroundColor: colors.card }]}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.previewIconContainer}
              >
                <MaterialCommunityIcons name="export" size={24} color={colors.primary} />
              </LinearGradient>
              <Text style={[styles.previewItemTitle, { color: colors.text }]}>Data Export</Text>
              <Text style={[styles.previewItemDesc, { color: colors.textSecondary }]}>
                Export your habit data
              </Text>
            </View>

            <View style={[styles.previewItem, { backgroundColor: colors.card }]}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.previewIconContainer}
              >
                <MaterialCommunityIcons name="cloud-sync" size={24} color={colors.primary} />
              </LinearGradient>
              <Text style={[styles.previewItemTitle, { color: colors.text }]}>Cloud Backup</Text>
              <Text style={[styles.previewItemDesc, { color: colors.textSecondary }]}>
                Never lose your progress
              </Text>
            </View>

            <View style={[styles.previewItem, { backgroundColor: colors.card }]}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.previewIconContainer}
              >
                <MaterialCommunityIcons name="account-group" size={24} color={colors.primary} />
              </LinearGradient>
              <Text style={[styles.previewItemTitle, { color: colors.text }]}>Group Challenges</Text>
              <Text style={[styles.previewItemDesc, { color: colors.textSecondary }]}>
                Compete with friends
              </Text>
            </View>

            <View style={[styles.previewItem, { backgroundColor: colors.card }]}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.previewIconContainer}
              >
                <MaterialCommunityIcons name="medal" size={24} color={colors.primary} />
              </LinearGradient>
              <Text style={[styles.previewItemTitle, { color: colors.text }]}>Exclusive Badges</Text>
              <Text style={[styles.previewItemDesc, { color: colors.textSecondary }]}>
                Show off your achievements
              </Text>
            </View>
          </View>
        </View>

        {/* FAQ Section */}
        <View style={styles.faqSection}>
          <Text style={[styles.faqTitle, { color: colors.text }]}>Frequently Asked Questions</Text>
          
          <View style={[styles.faqItem, { backgroundColor: colors.card }]}>
            <Text style={[styles.faqQuestion, { color: colors.primary }]}>When will premium be available?</Text>
            <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
              We're aiming to launch premium features soon. Sign up for notifications to be the first to know!
            </Text>
          </View>

          <View style={[styles.faqItem, { backgroundColor: colors.card }]}>
            <Text style={[styles.faqQuestion, { color: colors.primary }]}>Will there be a free trial?</Text>
            <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
              Yes! We plan to offer a free trial period so you can experience all premium features before committing.
            </Text>
          </View>

          <View style={[styles.faqItem, { backgroundColor: colors.card }]}>
            <Text style={[styles.faqQuestion, { color: colors.primary }]}>Can I cancel anytime?</Text>
            <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
              Absolutely! All premium plans will come with the flexibility to cancel anytime.
            </Text>
          </View>

          <View style={[styles.faqItem, { backgroundColor: colors.card }]}>
            <Text style={[styles.faqQuestion, { color: colors.primary }]}>What payment methods will be accepted?</Text>
            <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
              We'll support credit cards, PayPal, Apple Pay, and Google Pay at launch.
            </Text>
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            Premium features are currently under development
          </Text>
          <Text style={[styles.footerSubtext, { color: colors.textSecondary }]}>
            Stay tuned for updates!
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 20, 
    paddingTop: 60, 
    paddingBottom: 20 
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  heroSection: {
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
  },
  heroGradient: {
    padding: 32,
    alignItems: 'center',
    gap: 12,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroSubtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    textAlign: 'center',
  },
  comingSoonBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  comingSoonText: {
    flex: 1,
  },
  comingSoonTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  comingSoonSubtitle: {
    fontSize: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  planCard: { 
    marginHorizontal: 20, 
    marginBottom: 16, 
    padding: 20, 
    borderRadius: 16, 
    borderWidth: 2, 
    position: 'relative' 
  },
  selectedPlan: { 
    borderWidth: 3 
  },
  popularBadge: { 
    position: 'absolute', 
    top: -12, 
    right: 20, 
    paddingHorizontal: 12, 
    paddingVertical: 4, 
    borderRadius: 12 
  },
  popularText: { 
    color: '#FFFFFF', 
    fontSize: 12, 
    fontWeight: '600' 
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  planName: { 
    fontSize: 24, 
    fontWeight: '700' 
  },
  bestValueBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  bestValueText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  pricePlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  pricePlaceholderText: {
    fontSize: 14,
  },
  featuresList: { 
    gap: 10, 
    marginTop: 8 
  },
  featureItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  featureText: { 
    fontSize: 14 
  },
  notifyButton: { 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginHorizontal: 20, 
    paddingVertical: 16, 
    borderRadius: 12, 
    marginBottom: 24 
  },
  notifyButtonText: { 
    color: '#FFFFFF', 
    fontSize: 18, 
    fontWeight: '600' 
  },
  previewSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  previewTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  previewGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  previewItem: {
    flex: 1,
    minWidth: '45%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    gap: 8,
  },
  previewIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  previewItemTitle: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  previewItemDesc: {
    fontSize: 11,
    textAlign: 'center',
  },
  faqSection: {
    marginHorizontal: 20,
    marginBottom: 24,
  },
  faqTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  faqItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  faqAnswer: {
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 30,
    gap: 6,
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
  },
  footerSubtext: {
    fontSize: 11,
    textAlign: 'center',
  },
});