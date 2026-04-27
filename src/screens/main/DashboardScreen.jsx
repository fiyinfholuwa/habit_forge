// src/screens/main/DashboardScreen.jsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import {
  Alert,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useAuth } from '../../context/AuthContext';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { user, logout } = useAuth();
  const { colors } = useTheme();
  const { habits, points, level, loadHabits, completeHabit } = useHabits();

  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({
    totalHabits: 0,
    completedToday: 0,
    currentStreak: 7,
    completionRate: 65,
  });

  useFocusEffect(
    useCallback(() => {
      loadHabits();
    }, [loadHabits])
  );

  const handleLogout = async () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          try {
            await logout();
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          } catch (e) {
            console.log('Logout error:', e);
          }
        },
      },
    ]);
  };

  const updateStats = () => {
    if (habits.length) {
      const completed = habits.filter((h) => h.completed).length;
      const rate = (completed / habits.length) * 100;
      setStats((prev) => ({
        ...prev,
        totalHabits: habits.length,
        completedToday: completed,
        completionRate: Math.round(rate),
      }));
    }
  };

  useFocusEffect(
    useCallback(() => {
      updateStats();
    }, [habits])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHabits();
    updateStats();
    setRefreshing(false);
  };

  const StatCard = ({ label, value, icon, color, unit }) => (
    <View style={[styles.statCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={[styles.statIconContainer, { backgroundColor: color + '15' }]}>
        <FontAwesome5 name={icon} size={20} color={color || colors.primary} />
      </View>
      <View style={styles.statInfo}>
        <Text style={[styles.statValue, { color: colors.text }]}>
          {value}
          {unit && <Text style={styles.statUnit}>{unit}</Text>}
        </Text>
        <Text style={[styles.statLabel, { color: colors.textSecondary }]}>{label}</Text>
      </View>
    </View>
  );

  const HabitCard = ({ habit }) => (
    <TouchableOpacity
      style={[styles.habitCard, { backgroundColor: colors.card, borderColor: colors.border }]}
      onPress={() => navigation.navigate('HabitDetail', { habit })}
      activeOpacity={0.7}
    >
      <View style={styles.habitContent}>
        <View style={styles.habitInfo}>
          <View style={styles.habitHeader}>
            <View style={[styles.habitIconCircle, { backgroundColor: habit.completed ? '#4CAF50' : colors.primary }]}>
              <MaterialCommunityIcons name={habit.completed ? "check" : "flag"} size={16} color="#FFFFFF" />
            </View>
            <Text style={[styles.habitTitle, { color: colors.text }]}>{habit.title}</Text>
            {habit.completed && (
              <View style={styles.completedBadge}>
                <Text style={styles.completedBadgeText}>✓ DONE</Text>
              </View>
            )}
          </View>
          
          <Text style={[styles.habitDescription, { color: colors.textSecondary }]} numberOfLines={1}>
            {habit.description}
          </Text>

          <View style={styles.habitFooter}>
            <View style={styles.streakContainer}>
              <MaterialCommunityIcons name="fire" size={12} color="#FF6B6B" />
              <Text style={[styles.streakText, { color: colors.textSecondary }]}>
                {habit.streak || 0} days
              </Text>
            </View>
            <View style={styles.xpContainer}>
              <MaterialCommunityIcons name="star-four-points" size={12} color="#FFD700" />
              <Text style={[styles.xpText, { color: colors.textSecondary }]}>
                +{habit.target_value || 10} XP
              </Text>
            </View>
          </View>
        </View>

        {!habit.completed && (
          <TouchableOpacity
            style={[styles.completeButton, { backgroundColor: colors.primary }]}
 onPress={() => navigation.navigate('HabitDetail', { habit })}          >
            <MaterialCommunityIcons name="sword" size={14} color="#FFFFFF" />
            <Text style={styles.completeButtonText}>Complete</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );

  const nextLevelXP = (level + 1) * 100;
  const xpProgress = ((points - (level * 100)) / 100) * 100;

  const getLevelTitle = (level) => {
    const titles = ['Novice', 'Apprentice', 'Adept', 'Expert', 'Master', 'Grandmaster', 'Legend'];
    return titles[Math.min(level, titles.length - 1)] || 'Legend';
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      <ScrollView
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.headerSection}>
          <View style={styles.headerTop}>
            <View style={styles.userSection}>
              <View style={[styles.avatarContainer, { backgroundColor: colors.primary + '20' }]}>
                <FontAwesome5 name="user-astronaut" size={32} color={colors.primary} />
              </View>
              <View style={styles.userInfo}>
                <Text style={[styles.userName, { color: colors.text }]}>{user?.name || 'User'}</Text>
                <Text style={[styles.levelTitle, { color: colors.primary }]}>{getLevelTitle(level)}</Text>
              </View>
            </View>
            
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={[styles.iconButton, { backgroundColor: colors.card }]}
                onPress={() => navigation.navigate('Leaderboard')}
              >
                <MaterialCommunityIcons name="trophy" size={22} color={colors.primary} />
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.iconButton, { backgroundColor: colors.card }]}
                onPress={handleLogout}
              >
                <Ionicons name="log-out-outline" size={22} color={colors.error} />
              </TouchableOpacity>
            </View>
          </View>

          {/* XP Progress Section */}
          <View style={styles.xpCard}>
            <View style={styles.xpHeader}>
              <View style={styles.xpLevel}>
                <MaterialCommunityIcons name="star-four-points" size={20} color="#FFD700" />
                <Text style={[styles.xpLevelText, { color: colors.text }]}>Level {level}</Text>
              </View>
              <Text style={[styles.xpPoints, { color: colors.textSecondary }]}>
                {points} / {nextLevelXP} XP
              </Text>
            </View>
            <View style={[styles.xpBar, { backgroundColor: colors.border }]}>
              <View style={[styles.xpFill, { backgroundColor: colors.primary, width: `${Math.min(100, Math.max(0, xpProgress))}%` }]} />
            </View>
          </View>
        </View>

        {/* Stats Grid - 2x2 Layout */}
        <View style={styles.statsGrid}>
          <StatCard label="Total XP" value={points} icon="star" color="#FFD700" />
          <StatCard label="Current Level" value={level} icon="chart-line" color="#4CAF50" />
          <StatCard label="Day Streak" value={stats.currentStreak} icon="fire" color="#FF6B6B" unit="d" />
          <StatCard label="Success Rate" value={stats.completionRate} icon="trophy" color="#9C27B0" unit="%" />
        </View>


        {/* Quests Section */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <MaterialCommunityIcons name="sword-cross" size={22} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Active Quests</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('Habits')}>
            <Text style={[styles.seeAllText, { color: colors.primary }]}>View All</Text>
          </TouchableOpacity>
        </View>

        {/* Habits List */}
        {habits.slice(0, 3).map((habit) => (
          <HabitCard key={habit.id} habit={habit} />
        ))}

        {/* Empty State */}
        {habits.length === 0 && (
          <View style={[styles.emptyContainer, { backgroundColor: colors.card }]}>
            <MaterialCommunityIcons name="compass-outline" size={64} color={colors.textSecondary} />
            <Text style={[styles.emptyText, { color: colors.text }]}>No Active Quests</Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
              Start your journey by creating your first quest
            </Text>
            <TouchableOpacity
              style={[styles.createButton, { backgroundColor: colors.primary }]}
              onPress={() => navigation.navigate('CreateHabit')}
            >
              <Text style={styles.createButtonText}>Create Quest</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatarContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userInfo: {
    gap: 4,
  },
  userName: {
    fontSize: 18,
    fontWeight: '700',
  },
  levelTitle: {
    fontSize: 12,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  xpCard: {
    padding: 16,
    borderRadius: 16,
    backgroundColor: 'rgba(0,0,0,0.02)',
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  xpLevel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  xpLevelText: {
    fontSize: 14,
    fontWeight: '600',
  },
  xpPoints: {
    fontSize: 12,
  },
  xpBar: {
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
  },
  xpFill: {
    height: '100%',
    borderRadius: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  statCard: {
    width: '48%', // This ensures exactly 2 cards per row with gap
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
    marginBottom: 12, // Add spacing between rows
  },
  statIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statInfo: {
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 2,
  },
  statUnit: {
    fontSize: 12,
    fontWeight: '400',
  },
  statLabel: {
    fontSize: 12,
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 24,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  sectionTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '600',
  },
  habitCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
  },
  habitContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  habitInfo: {
    flex: 1,
    gap: 6,
  },
  habitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  habitIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitTitle: {
    fontSize: 15,
    fontWeight: '600',
    flex: 1,
  },
  completedBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  completedBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  habitDescription: {
    fontSize: 12,
  },
  habitFooter: {
    flexDirection: 'row',
    gap: 12,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  streakText: {
    fontSize: 11,
  },
  xpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  xpText: {
    fontSize: 11,
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 12,
  },
  emptyContainer: {
    marginHorizontal: 20,
    marginVertical: 40,
    paddingVertical: 48,
    borderRadius: 16,
    alignItems: 'center',
    gap: 12,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 8,
  },
  emptySubtext: {
    fontSize: 13,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  createButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
});