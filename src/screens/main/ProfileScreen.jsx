// src/screens/main/ProfileScreen.jsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Linking,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useHabits } from '../../context/HabitContext';
import { useNotifications } from '../../context/NotificationContext';
import { useTheme } from '../../context/ThemeContext';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout, deleteAccount } = useAuth();
  const { colors, isDarkMode, toggleTheme } = useTheme();
  const { points, level } = useHabits();
  const { unreadCount, notifications, markAsRead } = useNotifications();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);
  
  // Modal states
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);

  const FAQ_DATA = [
    {
      id: 1,
      question: "How to create a habit?",
      answer: "Tap the '+' button on the home screen or go to 'New Quest' from the dashboard. Fill in the habit details including title, description, and XP value, then save to start tracking."
    },
    {
      id: 2,
      question: "How does XP work?",
      answer: "You earn XP by completing habits. Each habit gives a set amount of XP. As you accumulate XP, your level increases, unlocking new achievements and rewards."
    },
    {
      id: 3,
      question: "Premium features explained",
      answer: "Premium includes: unlimited habits, advanced analytics, custom themes, priority support, cloud backup, and exclusive achievements. Upgrade to get the most out of HabitForge!"
    },
    {
      id: 4,
      question: "How to add friends?",
      answer: "Go to the Friends section from the profile menu. You can search for users by email or username and send friend requests to compete on leaderboards."
    },
    {
      id: 5,
      question: "Can I export my data?",
      answer: "Yes! Premium users can export their habit data as CSV or JSON from Settings > Data Management."
    }
  ];

  const handleLogout = async () => {
    setShowLogoutModal(false);
    try {
      await logout();
      navigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to logout');
    }
  };

  const handleDeleteAccount = async () => {
    if (!deletePassword) {
      Alert.alert('Error', 'Please enter your password');
      return;
    }
    
    setIsDeleting(true);
    try {
      const result = await deleteAccount(deletePassword);
      if (result.success) {
        setShowDeleteModal(false);
        Alert.alert('Account Deleted', 'Your account has been permanently deleted. We\'re sorry to see you go!');
        navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      } else {
        Alert.alert('Error', result.error || 'Failed to delete account. Please check your password.');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to delete account. Please try again.');
    } finally {
      setIsDeleting(false);
      setDeletePassword('');
    }
  };

  const handleEmailSupport = () => {
    Linking.openURL('mailto:support@habitforge.com');
    setShowSupportModal(false);
  };

  const handleWhatsAppSupport = () => {
    Linking.openURL('https://wa.me/1234567890?text=Hello%20I%20need%20help%20with%20HabitForge');
    setShowSupportModal(false);
  };

  const handleViewAllNotifications = () => {
    setShowNotificationsModal(false);
    navigation.navigate('Notifications');
  };

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const MenuItem = ({ icon, iconSet = 'Material', title, onPress, rightElement, badge, color, danger }) => {
    const renderIcon = () => {
      if (iconSet === 'Ionicons') {
        return <Ionicons name={icon} size={22} color={danger ? colors.error : (color || colors.textSecondary)} />;
      } else if (iconSet === 'FontAwesome5') {
        return <FontAwesome5 name={icon} size={20} color={danger ? colors.error : (color || colors.textSecondary)} />;
      } else {
        return <MaterialCommunityIcons name={icon} size={22} color={danger ? colors.error : (color || colors.textSecondary)} />;
      }
    };

    return (
      <TouchableOpacity style={[styles.menuItem, { borderBottomColor: colors.border }]} onPress={onPress} activeOpacity={0.7}>
        <View style={styles.menuLeft}>
          {renderIcon()}
          <Text style={[styles.menuTitle, { color: danger ? colors.error : colors.text }]}>{title}</Text>
          {badge && (
            <View style={[styles.menuBadge, { backgroundColor: colors.primary }]}>
              <Text style={styles.menuBadgeText}>{badge}</Text>
            </View>
          )}
        </View>
        {rightElement || <MaterialCommunityIcons name="chevron-right" size={20} color={danger ? colors.error : colors.textSecondary} />}
      </TouchableOpacity>
    );
  };

  const FaqItem = ({ item }) => (
    <View style={[styles.faqItem, { borderBottomColor: colors.border }]}>
      <TouchableOpacity 
        style={styles.faqQuestionContainer} 
        onPress={() => toggleFaq(item.id)}
        activeOpacity={0.7}
      >
        <Text style={[styles.faqQuestion, { color: colors.primary }]}>{item.question}</Text>
        <MaterialCommunityIcons 
          name={expandedFaq === item.id ? "chevron-up" : "chevron-down"} 
          size={24} 
          color={colors.primary} 
        />
      </TouchableOpacity>
      {expandedFaq === item.id && (
        <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>
          {item.answer}
        </Text>
      )}
    </View>
  );

  const nextLevelXP = (level + 1) * 100;
  const currentLevelXP = level * 100;
  const xpProgress = ((points - currentLevelXP) / 100) * 100;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <MaterialCommunityIcons name="account-circle" size={32} color={colors.primary} />
          <Text style={[styles.headerTitle, { color: colors.text }]}>Profile</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Profile Card - Removed elevation for Android */}
        <View style={[styles.profileCard, { backgroundColor: colors.card }]}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={[colors.primary, colors.primary + '80']}
              style={styles.avatarGradient}
            >
              <Text style={styles.avatarText}>
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </Text>
            </LinearGradient>
            <TouchableOpacity style={styles.editAvatarButton}>
              <MaterialCommunityIcons name="pencil" size={14} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
          
          <Text style={[styles.userName, { color: colors.text }]}>{user?.name || 'User'}</Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{user?.email || 'user@example.com'}</Text>
          
          <View style={[styles.planBadge, { backgroundColor: user?.plan === 'premium' ? '#FFD70020' : colors.primary + '20' }]}>
            {user?.plan === 'premium' ? (
              <MaterialCommunityIcons name="crown" size={14} color="#FFD700" />
            ) : (
              <MaterialCommunityIcons name="star-outline" size={14} color={colors.primary} />
            )}
            <Text style={[styles.planText, { color: user?.plan === 'premium' ? '#FFD700' : colors.primary }]}>
              {user?.plan === 'premium' ? 'Premium Member' : 'Free Plan'}
            </Text>
          </View>

          {/* XP Bar */}
          <View style={styles.xpContainer}>
            <View style={styles.xpHeader}>
              <View style={styles.xpLevel}>
                <MaterialCommunityIcons name="star-four-points" size={14} color="#FFD700" />
                <Text style={[styles.xpText, { color: colors.text }]}>Level {level}</Text>
              </View>
              <Text style={[styles.xpPoints, { color: colors.textSecondary }]}>
                {points} / {nextLevelXP} XP
              </Text>
            </View>
            <View style={[styles.xpBar, { backgroundColor: colors.border }]}>
              <View style={[styles.xpFill, { backgroundColor: colors.primary, width: `${Math.min(100, Math.max(0, xpProgress))}%` }]} />
            </View>
          </View>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="fire" size={20} color="#FF6B6B" />
              <Text style={[styles.statValue, { color: colors.text }]}>{user?.streak || 0}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Day Streak</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="trophy" size={20} color="#FFD700" />
              <Text style={[styles.statValue, { color: colors.text }]}>{user?.achievements || 0}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Achievements</Text>
            </View>
            <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
            <View style={styles.statItem}>
              <MaterialCommunityIcons name="calendar-check" size={20} color="#4CAF50" />
              <Text style={[styles.statValue, { color: colors.text }]}>{user?.totalHabits || 0}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Habits Created</Text>
            </View>
          </View>
        </View>

        {/* Preferences Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Preferences</Text>
          <MenuItem 
            icon="theme-light-dark" 
            title="Dark Mode" 
            rightElement={
              <Switch 
                value={isDarkMode} 
                onValueChange={toggleTheme} 
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={isDarkMode ? '#FFFFFF' : '#FFFFFF'}
              />
            } 
          />
          <MenuItem 
            icon="bell-outline" 
            iconSet="Material" 
            title="Notifications" 
            rightElement={
              <Switch 
                value={notificationsEnabled} 
                onValueChange={setNotificationsEnabled} 
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={notificationsEnabled ? '#FFFFFF' : '#FFFFFF'}
              />
            } 
          />
        </View>

        {/* Gaming Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Gaming</Text>
          <MenuItem icon="trophy" title="Leaderboard" onPress={() => navigation.navigate('Leaderboard')} />
          <MenuItem icon="account-group" title="Friends" onPress={() => navigation.navigate('Friends')} />
          <MenuItem 
            icon="bell-ring" 
            title="Notifications" 
            onPress={() => setShowNotificationsModal(true)} 
            badge={unreadCount > 0 ? unreadCount : null} 
          />
        </View>

        {/* Account Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>Account</Text>
          <MenuItem icon="shield-account" title="Privacy & Security" onPress={() => setShowPrivacyModal(true)} />
          <MenuItem icon="help-circle" title="Help & Support" onPress={() => setShowSupportModal(true)} />
          <MenuItem icon="file-document" title="Terms & Privacy" onPress={() => setShowTermsModal(true)} />
          <MenuItem 
            icon="delete-forever" 
            title="Delete Account" 
            onPress={() => setShowDeleteModal(true)} 
            danger={true}
          />
        </View>

        {/* Logout Button */}
        <TouchableOpacity 
          style={[styles.logoutButton, { backgroundColor: colors.error + '10' }]} 
          onPress={() => setShowLogoutModal(true)}
          activeOpacity={0.7}
        >
          <MaterialCommunityIcons name="logout" size={22} color={colors.error} />
          <Text style={[styles.logoutText, { color: colors.error }]}>Logout</Text>
        </TouchableOpacity>

        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: colors.textSecondary }]}>Version 2.0.0</Text>
          <Text style={[styles.buildText, { color: colors.textSecondary }]}>Build #420</Text>
        </View>
      </ScrollView>

      {/* Notifications Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={showNotificationsModal}
        onRequestClose={() => setShowNotificationsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <MaterialCommunityIcons name="bell-ring" size={24} color={colors.primary} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Notifications</Text>
              </View>
              <TouchableOpacity onPress={() => setShowNotificationsModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalScroll}>
              {notifications && notifications.length > 0 ? (
                notifications.slice(0, 5).map((notification, index) => (
                  <TouchableOpacity 
                    key={notification.id || index}
                    style={[styles.notificationItem, { borderBottomColor: colors.border }]}
                    onPress={() => {
                      markAsRead(notification.id);
                      setShowNotificationsModal(false);
                      if (notification.navigateTo) {
                        navigation.navigate(notification.navigateTo);
                      }
                    }}
                  >
                    <View style={[styles.notificationIcon, { backgroundColor: colors.primary + '20' }]}>
                      <MaterialCommunityIcons name={notification.icon || "bell"} size={20} color={colors.primary} />
                    </View>
                    <View style={styles.notificationContent}>
                      <Text style={[styles.notificationTitle, { color: colors.text }]}>
                        {notification.title || 'New Notification'}
                      </Text>
                      <Text style={[styles.notificationMessage, { color: colors.textSecondary }]}>
                        {notification.message || 'You have a new notification'}
                      </Text>
                      <Text style={[styles.notificationTime, { color: colors.textSecondary }]}>
                        {notification.time || 'Just now'}
                      </Text>
                    </View>
                    {!notification.read && <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />}
                  </TouchableOpacity>
                ))
              ) : (
                <View style={styles.emptyNotifications}>
                  <MaterialCommunityIcons name="bell-off-outline" size={48} color={colors.textSecondary} />
                  <Text style={[styles.emptyNotificationsText, { color: colors.textSecondary }]}>
                    No notifications yet
                  </Text>
                </View>
              )}
            </ScrollView>

            <TouchableOpacity 
              style={[styles.modalCloseButton, { backgroundColor: colors.primary }]}
              onPress={handleViewAllNotifications}
            >
              <Text style={styles.modalCloseButtonText}>View All Notifications</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Privacy & Security Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={showPrivacyModal}
        onRequestClose={() => setShowPrivacyModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <MaterialCommunityIcons name="shield-account" size={24} color={colors.primary} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Privacy & Security</Text>
              </View>
              <TouchableOpacity onPress={() => setShowPrivacyModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalScroll}>
              <View style={styles.privacySection}>
                <Text style={[styles.privacyHeading, { color: colors.primary }]}>Data Collection</Text>
                <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
                  We collect basic account information including your name, email, and habit tracking data to provide personalized experience. Your data is encrypted and stored securely.
                </Text>
              </View>

              <View style={styles.privacySection}>
                <Text style={[styles.privacyHeading, { color: colors.primary }]}>Data Usage</Text>
                <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
                  • Habit tracking for personal progress{'\n'}
                  • Analytics to improve app features{'\n'}
                  • Sync across your devices{'\n'}
                  • Optional social features with friends
                </Text>
              </View>

              <View style={styles.privacySection}>
                <Text style={[styles.privacyHeading, { color: colors.primary }]}>Your Rights</Text>
                <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
                  • Access your data anytime{'\n'}
                  • Request data deletion{'\n'}
                  • Opt-out of analytics{'\n'}
                  • Export your habit data
                </Text>
              </View>

              <View style={styles.privacySection}>
                <Text style={[styles.privacyHeading, { color: colors.primary }]}>Security</Text>
                <Text style={[styles.privacyText, { color: colors.textSecondary }]}>
                  We use industry-standard encryption to protect your data. Two-factor authentication is available for premium users.
                </Text>
              </View>
            </ScrollView>

            <TouchableOpacity 
              style={[styles.modalCloseButton, { backgroundColor: colors.primary }]}
              onPress={() => setShowPrivacyModal(false)}
            >
              <Text style={styles.modalCloseButtonText}>Got it</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Help & Support Modal with Collapsible FAQ */}
      <Modal
        animationType="slide"
        transparent
        visible={showSupportModal}
        onRequestClose={() => setShowSupportModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <MaterialCommunityIcons name="help-circle" size={24} color={colors.primary} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Help & Support</Text>
              </View>
              <TouchableOpacity onPress={() => setShowSupportModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <Text style={[styles.supportSubtitle, { color: colors.textSecondary }]}>
              Choose how you'd like to get support
            </Text>

            <TouchableOpacity 
              style={[styles.supportOption, { borderColor: colors.border }]}
              onPress={handleEmailSupport}
            >
              <View style={[styles.supportOptionGradient, { backgroundColor: colors.primary + '10' }]}>
                <MaterialCommunityIcons name="email" size={32} color={colors.primary} />
                <View style={styles.supportOptionText}>
                  <Text style={[styles.supportOptionTitle, { color: colors.text }]}>Email Support</Text>
                  <Text style={[styles.supportOptionDesc, { color: colors.textSecondary }]}>
                    Get response within 24 hours
                  </Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.supportOption, { borderColor: colors.border }]}
              onPress={handleWhatsAppSupport}
            >
              <View style={[styles.supportOptionGradient, { backgroundColor: colors.primary + '10' }]}>
                <MaterialCommunityIcons name="whatsapp" size={32} color="#25D366" />
                <View style={styles.supportOptionText}>
                  <Text style={[styles.supportOptionTitle, { color: colors.text }]}>WhatsApp Support</Text>
                  <Text style={[styles.supportOptionDesc, { color: colors.textSecondary }]}>
                    Chat with our support team
                  </Text>
                </View>
                <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textSecondary} />
              </View>
            </TouchableOpacity>

            <View style={styles.faqSection}>
              <Text style={[styles.faqTitle, { color: colors.text }]}>Frequently Asked Questions</Text>
              {FAQ_DATA.map((faq) => (
                <FaqItem key={faq.id} item={faq} />
              ))}
            </View>

            <TouchableOpacity 
              style={[styles.modalCloseButton, { backgroundColor: colors.primary }]}
              onPress={() => setShowSupportModal(false)}
            >
              <Text style={styles.modalCloseButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Terms & Privacy Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={showTermsModal}
        onRequestClose={() => setShowTermsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <MaterialCommunityIcons name="file-document" size={24} color={colors.primary} />
                <Text style={[styles.modalTitle, { color: colors.text }]}>Terms & Privacy</Text>
              </View>
              <TouchableOpacity onPress={() => setShowTermsModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.modalScroll}>
              <View style={styles.termsSection}>
                <Text style={[styles.termsHeading, { color: colors.primary }]}>Terms of Service</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  By using HabitForge, you agree to these terms. Last updated: January 2024
                </Text>
              </View>

              <View style={styles.termsSection}>
                <Text style={[styles.termsSubheading, { color: colors.text }]}>1. Account Responsibility</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  You are responsible for maintaining the security of your account and for all activities that occur under your account.
                </Text>
              </View>

              <View style={styles.termsSection}>
                <Text style={[styles.termsSubheading, { color: colors.text }]}>2. Premium Subscription</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  Premium features require active subscription. Cancellation can be done anytime through your account settings.
                </Text>
              </View>

              <View style={styles.termsSection}>
                <Text style={[styles.termsSubheading, { color: colors.text }]}>3. Data Privacy</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  We respect your privacy. Your data is never sold to third parties. You can request data deletion at any time.
                </Text>
              </View>

              <View style={styles.termsSection}>
                <Text style={[styles.termsSubheading, { color: colors.text }]}>4. Acceptable Use</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  You agree to use HabitForge only for lawful purposes and in accordance with our community guidelines.
                </Text>
              </View>

              <View style={styles.termsSection}>
                <Text style={[styles.termsSubheading, { color: colors.text }]}>5. Limitation of Liability</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  HabitForge is provided "as is" without warranties. We are not liable for any damages arising from use.
                </Text>
              </View>

              <View style={styles.termsSection}>
                <Text style={[styles.termsHeading, { color: colors.primary }]}>Contact</Text>
                <Text style={[styles.termsText, { color: colors.textSecondary }]}>
                  Questions? Contact us at legal@habitforge.com
                </Text>
              </View>
            </ScrollView>

            <TouchableOpacity 
              style={[styles.modalCloseButton, { backgroundColor: colors.primary }]}
              onPress={() => setShowTermsModal(false)}
            >
              <Text style={styles.modalCloseButtonText}>I Agree</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Delete Account Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={showDeleteModal}
        onRequestClose={() => {
          setShowDeleteModal(false);
          setDeletePassword('');
        }}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <MaterialCommunityIcons name="delete-forever" size={24} color={colors.error} />
                <Text style={[styles.modalTitle, { color: colors.error }]}>Delete Account</Text>
              </View>
              <TouchableOpacity onPress={() => {
                setShowDeleteModal(false);
                setDeletePassword('');
              }}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.deleteWarning}>
              <MaterialCommunityIcons name="alert-circle" size={32} color={colors.error} />
              <Text style={[styles.deleteWarningTitle, { color: colors.error }]}>Warning: This action is irreversible!</Text>
              <Text style={[styles.deleteWarningText, { color: colors.textSecondary }]}>
                Deleting your account will permanently remove all your data including:
              </Text>
              <View style={styles.deleteList}>
                <Text style={[styles.deleteListItem, { color: colors.textSecondary }]}>• All habits and tracking data</Text>
                <Text style={[styles.deleteListItem, { color: colors.textSecondary }]}>• Your XP, levels, and achievements</Text>
                <Text style={[styles.deleteListItem, { color: colors.textSecondary }]}>• Friends and follow partners</Text>
                <Text style={[styles.deleteListItem, { color: colors.textSecondary }]}>• Premium subscription (if any)</Text>
              </View>
            </View>

            <View style={styles.passwordContainer}>
              <Text style={[styles.passwordLabel, { color: colors.text }]}>Enter your password to confirm</Text>
              <View style={[styles.passwordInputWrapper, { borderColor: colors.border, backgroundColor: colors.background }]}>
                <MaterialCommunityIcons name="lock" size={20} color={colors.textSecondary} />
                <TextInput
                  style={[styles.passwordInput, { color: colors.text }]}
                  placeholder="Enter your password"
                  placeholderTextColor={colors.textSecondary}
                  value={deletePassword}
                  onChangeText={setDeletePassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <MaterialCommunityIcons 
                    name={showPassword ? "eye-off" : "eye"} 
                    size={20} 
                    color={colors.textSecondary} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.deleteModalButtons}>
              <TouchableOpacity 
                style={[styles.deleteModalButton, styles.cancelDeleteButton, { borderColor: colors.border }]} 
                onPress={() => {
                  setShowDeleteModal(false);
                  setDeletePassword('');
                }}
              >
                <Text style={[styles.cancelDeleteButtonText, { color: colors.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.deleteModalButton, styles.confirmDeleteButton, { backgroundColor: colors.error }]} 
                onPress={handleDeleteAccount}
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <ActivityIndicator color="#FFFFFF" size="small" />
                ) : (
                  <Text style={styles.confirmDeleteButtonText}>Delete Account</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Logout Confirmation Modal */}
      <Modal
        animationType="fade"
        transparent
        visible={showLogoutModal}
        onRequestClose={() => setShowLogoutModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalIcon}>
              <MaterialCommunityIcons name="logout" size={50} color={colors.error} />
            </View>
            <Text style={[styles.modalTitle, { color: colors.text }]}>Logout</Text>
            <Text style={[styles.modalMessage, { color: colors.textSecondary }]}>
              Are you sure you want to logout? You'll need to login again to access your account.
            </Text>
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton, { borderColor: colors.border }]} 
                onPress={() => setShowLogoutModal(false)}
              >
                <Text style={[styles.cancelButtonText, { color: colors.textSecondary }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton, { backgroundColor: colors.error }]} 
                onPress={handleLogout}
              >
                <Text style={styles.confirmButtonText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    paddingHorizontal: 20, 
    paddingTop: 60, 
    paddingBottom: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  profileCard: { 
    marginHorizontal: 20, 
    marginBottom: 20, 
    padding: 20, 
    borderRadius: 20, 
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  avatarGradient: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#4CAF50',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userName: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  userEmail: { fontSize: 14, marginBottom: 12 },
  planBadge: { 
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12, 
    paddingVertical: 6, 
    borderRadius: 16, 
    marginBottom: 16 
  },
  planText: { fontSize: 12, fontWeight: '600' },
  xpContainer: {
    width: '100%',
    marginBottom: 16,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  xpLevel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  xpText: {
    fontSize: 12,
    fontWeight: '600',
  },
  xpPoints: {
    fontSize: 11,
  },
  xpBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    borderRadius: 3,
  },
  statsRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginBottom: 16,
    width: '100%',
  },
  statItem: { 
    alignItems: 'center', 
    flex: 1,
    gap: 4,
  },
  statValue: { 
    fontSize: 18, 
    fontWeight: '700' 
  },
  statLabel: { 
    fontSize: 11,
    fontWeight: '500',
  },
  statDivider: { 
    width: 1, 
    height: 40 
  },
  section: { 
    marginHorizontal: 20, 
    marginBottom: 20, 
    borderRadius: 16, 
    overflow: 'hidden' 
  },
  sectionTitle: { 
    fontSize: 13, 
    fontWeight: '600', 
    paddingHorizontal: 16, 
    paddingTop: 14, 
    paddingBottom: 8,
    letterSpacing: 0.5,
  },
  menuItem: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: 16, 
    paddingVertical: 14, 
    borderBottomWidth: 1 
  },
  menuLeft: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 12 
  },
  menuTitle: { 
    fontSize: 15, 
    fontWeight: '500' 
  },
  menuBadge: { 
    minWidth: 22, 
    height: 22, 
    borderRadius: 11, 
    justifyContent: 'center', 
    alignItems: 'center', 
    paddingHorizontal: 6, 
    marginLeft: 8 
  },
  menuBadgeText: { 
    color: '#FFFFFF', 
    fontSize: 11, 
    fontWeight: 'bold' 
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 14,
    borderRadius: 14,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
  versionContainer: { 
    alignItems: 'center', 
    marginBottom: 30,
    gap: 4,
  },
  versionText: { 
    fontSize: 12,
  },
  buildText: {
    fontSize: 10,
    opacity: 0.6,
  },
  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '85%',
    padding: 20,
    borderRadius: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  modalScroll: {
    maxHeight: '70%',
  },
  modalCloseButton: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  modalCloseButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  // Notifications Modal
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  notificationMessage: {
    fontSize: 12,
    marginBottom: 2,
  },
  notificationTime: {
    fontSize: 10,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  emptyNotifications: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 12,
  },
  emptyNotificationsText: {
    fontSize: 14,
  },
  // Privacy Modal Styles
  privacySection: {
    marginBottom: 20,
  },
  privacyHeading: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  privacyText: {
    fontSize: 14,
    lineHeight: 20,
  },
  // Support Modal Styles
  supportSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  supportOption: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
  },
  supportOptionGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  supportOptionText: {
    flex: 1,
  },
  supportOptionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  supportOptionDesc: {
    fontSize: 12,
  },
  faqSection: {
    marginTop: 20,
    marginBottom: 16,
  },
  faqTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  faqItem: {
    borderBottomWidth: 1,
  },
  faqQuestionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
    marginRight: 12,
  },
  faqAnswer: {
    fontSize: 13,
    lineHeight: 18,
    paddingBottom: 12,
  },
  // Terms Modal Styles
  termsSection: {
    marginBottom: 20,
  },
  termsHeading: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },
  termsSubheading: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
  },
  termsText: {
    fontSize: 14,
    lineHeight: 20,
  },
  // Delete Account Modal Styles
  deleteWarning: {
    alignItems: 'center',
    marginBottom: 20,
    padding: 16,
    borderRadius: 12,
  },
  deleteWarningTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 8,
    textAlign: 'center',
  },
  deleteWarningText: {
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 12,
  },
  deleteList: {
    width: '100%',
  },
  deleteListItem: {
    fontSize: 12,
    marginBottom: 4,
  },
  passwordContainer: {
    marginBottom: 20,
  },
  passwordLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  passwordInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 52,
    gap: 12,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
  },
  deleteModalButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  deleteModalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelDeleteButton: {
    borderWidth: 1,
  },
  cancelDeleteButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  confirmDeleteButton: {},
  confirmDeleteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  // Logout Modal
  modalIcon: {
    marginBottom: 16,
  },
  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButton: {
    borderWidth: 1,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButton: {},
  confirmButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});