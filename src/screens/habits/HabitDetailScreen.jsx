// src/screens/habits/HabitDetail.jsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import {
  Alert,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function HabitDetail({ route }) {
  const { habit } = route.params;
  const navigation = useNavigation();
  const { colors } = useTheme();
  const [showPartnerModal, setShowPartnerModal] = useState(false);
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partner, setPartner] = useState(habit.partner || null);

  const getTypeIcon = () => {
    const icons = {
      timer: { icon: 'hourglass-half', color: '#FF9800', name: 'Timer', iconSet: 'FontAwesome5' },
      counter: { icon: 'counter', color: '#2196F3', name: 'Counter', iconSet: 'MaterialCommunityIcons' },
      duration: { icon: 'clock', color: '#9C27B0', name: 'Duration', iconSet: 'FontAwesome5' },
      checklist: { icon: 'checklist', color: '#4CAF50', name: 'Checklist', iconSet: 'MaterialCommunityIcons' },
      value: { icon: 'chart-line', color: '#FF5722', name: 'Value', iconSet: 'FontAwesome5' },
      boolean: { icon: 'toggle-switch', color: '#795548', name: 'Boolean', iconSet: 'MaterialCommunityIcons' },
    };
    return icons[habit.habit_type] || { icon: 'star', color: colors.primary, name: 'Habit', iconSet: 'MaterialCommunityIcons' };
  };

  const getDifficultyColor = () => {
    switch (habit.difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return colors.primary;
    }
  };

  const typeInfo = getTypeIcon();
  const difficultyColor = getDifficultyColor();

  const renderIcon = () => {
    if (typeInfo.iconSet === 'FontAwesome5') {
      return <FontAwesome5 name={typeInfo.icon} size={32} color="#FFFFFF" />;
    }
    return <MaterialCommunityIcons name={typeInfo.icon} size={32} color="#FFFFFF" />;
  };

  const StatCard = ({ label, value, icon, color, unit }) => (
    <LinearGradient
      colors={[colors.card, colors.card]}
      style={[styles.statCard, { shadowColor: color }]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={[styles.statIcon, { backgroundColor: color + '20' }]}>
        <MaterialCommunityIcons name={icon} size={20} color={color} />
      </View>
      <Text style={[styles.statValue, { color: color }]}>
        {value}{unit || ''}
      </Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </LinearGradient>
  );

  const InfoRow = ({ icon, label, value, color }) => (
    <View style={styles.infoRow}>
      <View style={styles.infoLeft}>
        <MaterialCommunityIcons name={icon} size={18} color={color || colors.primary} />
        <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>{label}</Text>
      </View>
      <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
    </View>
  );

  const handleAddPartner = () => {
    if (partnerEmail) {
      setPartner({ email: partnerEmail, name: partnerEmail.split('@')[0] });
      setShowPartnerModal(false);
      setPartnerEmail('');
      Alert.alert('Success', `Partner invitation sent to ${partnerEmail}!`);
    }
  };

  const handleEdit = () => {
    // Navigate to type-specific edit screen
    switch (habit.habit_type) {
      case 'timer':
        navigation.navigate('EditTimerHabit', { habit });
        break;
      case 'counter':
        navigation.navigate('EditCounterHabit', { habit });
        break;
      case 'value':
        navigation.navigate('EditValueHabit', { habit });
        break;
      case 'checklist':
        navigation.navigate('EditChecklistHabit', { habit });
        break;
      case 'boolean':
        navigation.navigate('EditBooleanHabit', { habit });
        break;
      default:
        navigation.navigate('EditHabit', { habit });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      {/* Header */}
      <LinearGradient
        colors={[typeInfo.color + '20', colors.background]}
        style={styles.headerGradient}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleEdit} style={styles.editButton}>
            <MaterialCommunityIcons name="pencil" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Habit Icon - Smaller */}
        <View style={styles.iconContainer}>
          <LinearGradient
            colors={[typeInfo.color, typeInfo.color + '80']}
            style={styles.iconGradient}
          >
            {renderIcon()}
          </LinearGradient>
        </View>

        <Text style={[styles.title, { color: colors.text }]}>{habit.title}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>{habit.description}</Text>
      </LinearGradient>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard 
            label="Current Streak" 
            value={habit.streak || 0} 
            icon="fire" 
            color="#FF6B6B" 
            unit=" days"
          />
          <StatCard 
            label="Best Streak" 
            value={habit.best_streak || 0} 
            icon="trophy" 
            color="#FFD700" 
            unit=" days"
          />
          <StatCard 
            label="Total XP" 
            value={habit.total_xp || 0} 
            icon="star-four-points" 
            color="#9C27B0" 
          />
          <StatCard 
            label="Completion" 
            value={habit.completion_rate || 0} 
            icon="percent" 
            color="#4CAF50" 
            unit="%"
          />
        </View>

        {/* Details Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="information" size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Quest Details</Text>
          </View>
          
          <InfoRow 
            icon="sword" 
            label="Quest Type" 
            value={typeInfo.name} 
            color={typeInfo.color}
          />
          
          <InfoRow 
            icon="target" 
            label="Target" 
            value={`${habit.target_value || 1} ${habit.target_unit || ''}`.trim()} 
          />
          
          <InfoRow 
            icon="signal" 
            label="Difficulty" 
            value={habit.difficulty?.toUpperCase() || 'MEDIUM'} 
            color={difficultyColor}
          />
          
          <InfoRow 
            icon="calendar-repeat" 
            label="Frequency" 
            value={habit.frequency?.replace('_', ' ').toUpperCase() || 'DAILY'} 
          />
          
          <InfoRow 
            icon="calendar" 
            label="Created" 
            value={new Date(habit.created_at).toLocaleDateString()} 
          />
        </View>

        {/* Follow Partner Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="account-group" size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Follow Partner</Text>
          </View>
          
          {partner ? (
            <View style={styles.partnerCard}>
              <LinearGradient
                colors={[colors.primary + '20', colors.primary + '05']}
                style={styles.partnerGradient}
              >
                <View style={styles.partnerAvatar}>
                  <Text style={styles.partnerInitial}>{partner.name[0].toUpperCase()}</Text>
                </View>
                <View style={styles.partnerInfo}>
                  <Text style={[styles.partnerName, { color: colors.text }]}>{partner.name}</Text>
                  <Text style={[styles.partnerEmail, { color: colors.textSecondary }]}>{partner.email}</Text>
                  <View style={styles.partnerStatus}>
                    <View style={styles.statusDot} />
                    <Text style={[styles.statusText, { color: colors.textSecondary }]}>Active together</Text>
                  </View>
                </View>
                <TouchableOpacity 
                  onPress={() => setPartner(null)}
                  style={styles.removePartnerButton}
                >
                  <MaterialCommunityIcons name="close-circle" size={24} color={colors.error} />
                </TouchableOpacity>
              </LinearGradient>
            </View>
          ) : (
            <TouchableOpacity 
              style={[styles.addPartnerButton, { borderColor: colors.border }]}
              onPress={() => setShowPartnerModal(true)}
            >
              <MaterialCommunityIcons name="account-plus" size={24} color={colors.primary} />
              <View>
                <Text style={[styles.addPartnerTitle, { color: colors.text }]}>Add Follow Partner</Text>
                <Text style={[styles.addPartnerSubtitle, { color: colors.textSecondary }]}>
                  Compete and stay motivated together
                </Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Progress Section */}
        <View style={[styles.section, { backgroundColor: colors.card }]}>
          <View style={styles.sectionHeader}>
            <MaterialCommunityIcons name="chart-line" size={20} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Progress</Text>
          </View>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={[styles.progressLabel, { color: colors.textSecondary }]}>Weekly Progress</Text>
              <Text style={[styles.progressPercent, { color: colors.primary }]}>65%</Text>
            </View>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View style={[styles.progressFill, { backgroundColor: colors.primary, width: '65%' }]} />
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={[styles.statItemValue, { color: colors.text }]}>12</Text>
              <Text style={[styles.statItemLabel, { color: colors.textSecondary }]}>Total Completions</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statItemValue, { color: colors.text }]}>8</Text>
              <Text style={[styles.statItemLabel, { color: colors.textSecondary }]}>This Month</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={[styles.statItemValue, { color: colors.text }]}>4</Text>
              <Text style={[styles.statItemLabel, { color: colors.textSecondary }]}>This Week</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={[styles.completeButton, { backgroundColor: '#4CAF50' }]} 
            onPress={() => Alert.alert('Complete', 'Mark this quest as complete?')}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons name="check-circle" size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Complete Quest</Text>
          </TouchableOpacity>
        </View>

        {/* Delete Button */}
        <TouchableOpacity 
          style={[styles.deleteButton, { backgroundColor: colors.error + '10' }]} 
          onPress={() => Alert.alert('Delete Quest', 'Are you sure you want to delete this quest?', [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => navigation.goBack() }
          ])}
        >
          <MaterialCommunityIcons name="trash-can-outline" size={20} color={colors.error} />
          <Text style={[styles.deleteButtonText, { color: colors.error }]}>Delete Quest</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Partner Modal */}
      <Modal
        animationType="slide"
        transparent
        visible={showPartnerModal}
        onRequestClose={() => setShowPartnerModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.card }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Add Follow Partner</Text>
              <TouchableOpacity onPress={() => setShowPartnerModal(false)}>
                <MaterialCommunityIcons name="close" size={24} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <Text style={[styles.modalSubtitle, { color: colors.textSecondary }]}>
              Enter your friend's email to invite them as your follow partner
            </Text>
            
            <View style={[styles.inputWrapper, { borderColor: colors.border, backgroundColor: colors.background }]}>
              <MaterialCommunityIcons name="email" size={20} color={colors.textSecondary} />
              <TextInput
                style={[styles.modalInput, { color: colors.text }]}
                placeholder="friend@example.com"
                placeholderTextColor={colors.textSecondary}
                value={partnerEmail}
                onChangeText={setPartnerEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            
            <TouchableOpacity 
              style={[styles.inviteButton, { backgroundColor: colors.primary }]}
              onPress={handleAddPartner}
            >
              <MaterialCommunityIcons name="send" size={20} color="#FFFFFF" />
              <Text style={styles.inviteButtonText}>Send Invitation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerGradient: {
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  iconGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 20,
  },
  description: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  section: {
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  infoLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '600',
  },
  partnerCard: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  partnerGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    gap: 12,
  },
  partnerAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FF6B6B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  partnerInitial: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  partnerInfo: {
    flex: 1,
  },
  partnerName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  partnerEmail: {
    fontSize: 12,
    marginBottom: 4,
  },
  partnerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50',
  },
  statusText: {
    fontSize: 11,
  },
  removePartnerButton: {
    padding: 4,
  },
  addPartnerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderWidth: 1,
    borderRadius: 12,
    borderStyle: 'dashed',
  },
  addPartnerTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  addPartnerSubtitle: {
    fontSize: 11,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  progressPercent: {
    fontSize: 13,
    fontWeight: '700',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statItemValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  statItemLabel: {
    fontSize: 11,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  actionsContainer: {
    marginBottom: 12,
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 30,
  },
  deleteButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    padding: 20,
    borderRadius: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  modalSubtitle: {
    fontSize: 13,
    marginBottom: 20,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  modalInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
  },
  inviteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  inviteButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});