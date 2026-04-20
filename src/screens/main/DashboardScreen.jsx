// src/screens/main/DashboardScreen.jsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Alert,
  Animated,
  Dimensions,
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

const { width } = Dimensions.get('window');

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

  // Animation values
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      loadHabits();
      startFloatingAnimation();
      startPulseAnimation();
    }, [loadHabits])
  );

  const startFloatingAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(floatAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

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

  useEffect(() => {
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
  }, [habits]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadHabits();
    setRefreshing(false);
  };

  const animateButton = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => rotateAnim.setValue(0));
  };

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const floatTranslate = floatAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  const StatCard = ({ label, value, icon, color, unit, gradient }) => (
    <LinearGradient
      colors={gradient || [colors.card, colors.card]}
      style={[styles.statCard, { shadowColor: color || colors.primary }]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Animated.View 
        style={[
          styles.statIcon, 
          { 
            backgroundColor: color + '20',
            transform: [{ translateY: floatTranslate }]
          }
        ]}
      >
        <FontAwesome5 name={icon} size={24} color={color || colors.primary} />
      </Animated.View>
      <Animated.Text style={[styles.statValue, { color: color || colors.text }]}>
        {value}
        {unit || ''}
      </Animated.Text>
      <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
        {label}
      </Text>
    </LinearGradient>
  );

  const HabitCard = ({ habit, index }) => (
    <Animated.View
      style={[
        styles.habitCard,
        { 
          backgroundColor: colors.card, 
          borderColor: colors.border,
          transform: [{ scale: scaleAnim }]
        },
      ]}
    >
      <TouchableOpacity
        style={styles.habitContent}
        onPress={() => navigation.navigate('HabitDetail', { habit })}
        activeOpacity={0.7}
      >
        <View style={styles.habitInfo}>
          <View style={styles.habitHeader}>
            <LinearGradient
              colors={habit.completed ? ['#4CAF50', '#45A049'] : [colors.primary, colors.primary + '80']}
              style={styles.habitIconCircle}
            >
              <MaterialCommunityIcons 
                name={habit.completed ? "check" : "flag"} 
                size={18} 
                color="#FFFFFF" 
              />
            </LinearGradient>
            <Text style={[styles.habitTitle, { color: colors.text }]}>
              {habit.title}
            </Text>
            {habit.completed && (
              <View style={styles.completedBadge}>
                <Text style={styles.completedBadgeText}>COMPLETED</Text>
              </View>
            )}
          </View>
          
          <Text
            style={[styles.habitDescription, { color: colors.textSecondary }]}
            numberOfLines={2}
          >
            {habit.description}
          </Text>

          <View style={styles.habitFooter}>
            <View style={styles.streakContainer}>
              <MaterialCommunityIcons name="fire" size={14} color="#FF6B6B" />
              <Text style={[styles.streakText, { color: colors.textSecondary }]}>
                {habit.streak || 0} day streak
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
          <Animated.View style={{ transform: [{ scale: scaleAnim }, { rotate }] }}>
            <TouchableOpacity
              style={[styles.completeButton, { backgroundColor: colors.primary }]}
              onPress={() => {
                animateButton();
                completeHabit(habit.id, {
                  progress_value: habit.target_value,
                });
              }}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons name="sword" size={16} color="#FFFFFF" />
              <Text style={styles.completeButtonText}>Complete</Text>
            </TouchableOpacity>
          </Animated.View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );

  const nextLevelXP = (level + 1) * 100;
  const currentLevelXP = level * 100;
  const xpNeeded = nextLevelXP - points;
  const xpProgress = ((points - currentLevelXP) / 100) * 100;

  const getLevelTitle = (level) => {
    const titles = ['Novice', 'Apprentice', 'Adept', 'Expert', 'Master', 'Grandmaster', 'Legend'];
    return titles[Math.min(level, titles.length - 1)] || 'Legend';
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section with Avatar */}
        <LinearGradient
          colors={[colors.primary + '30', colors.primary + '05', colors.background]}
          style={styles.heroGradient}
        >
          <View style={styles.heroSection}>
            <View style={styles.avatarContainer}>
              <LinearGradient
                colors={[colors.primary, colors.primary + '80']}
                style={styles.avatarGradient}
              >
                <Animated.View style={{ transform: [{ translateY: floatTranslate }] }}>
                  <FontAwesome5 name="user-astronaut" size={40} color="#FFFFFF" />
                </Animated.View>
              </LinearGradient>
              <View style={styles.levelBadge}>
                <Text style={styles.levelBadgeText}>{level}</Text>
              </View>
            </View>
            
            <View style={styles.userInfo}>
              <Text style={[styles.greeting, { color: colors.textSecondary }]}>
                Welcome back, Champion!
              </Text>
              <Text style={[styles.userName, { color: colors.text }]}>
                {user?.name || 'User'}
              </Text>
              <Text style={[styles.levelTitle, { color: colors.primary }]}>
                {getLevelTitle(level)}
              </Text>
            </View>

            <TouchableOpacity
              onPress={handleLogout}
              style={[styles.logoutButton, { backgroundColor: colors.error + '15' }]}
            >
              <Ionicons name="log-out-outline" size={20} color={colors.error} />
            </TouchableOpacity>
          </View>

          {/* XP Progress Section */}
          <View style={styles.xpContainer}>
            <View style={styles.xpHeader}>
              <View style={styles.xpLevel}>
                <MaterialCommunityIcons name="star-four-points" size={18} color="#FFD700" />
                <Text style={[styles.xpText, { color: colors.text }]}>Level {level}</Text>
              </View>
              <Text style={[styles.xpPoints, { color: colors.textSecondary }]}>
                {points} / {nextLevelXP} XP
              </Text>
            </View>
            <View style={[styles.xpBar, { backgroundColor: colors.border }]}>
              <Animated.View 
                style={[
                  styles.xpFill, 
                  { 
                    backgroundColor: colors.primary,
                    width: `${Math.min(100, Math.max(0, xpProgress))}%`
                  }
                ]} 
              />
            </View>
            <Text style={[styles.xpHint, { color: colors.textSecondary }]}>
              {xpNeeded > 0 ? `${xpNeeded} XP to reach ${getLevelTitle(level + 1)}` : 'Maximum level reached!'}
            </Text>
          </View>
        </LinearGradient>

        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          <StatCard 
            label="Total XP" 
            value={points} 
            icon="star" 
            color="#FFD700" 
            gradient={['#FFD70020', '#FFA50020']}
          />
          <StatCard 
            label="Level" 
            value={level} 
            icon="chart-line" 
            color="#4CAF50" 
            gradient={['#4CAF5020', '#45A04920']}
          />
          <StatCard 
            label="Streak" 
            value={stats.currentStreak} 
            icon="fire" 
            color="#FF6B6B" 
            unit="d"
            gradient={['#FF6B6B20', '#FF525220']}
          />
          <StatCard 
            label="Rate" 
            value={stats.completionRate} 
            icon="trophy" 
            color="#9C27B0" 
            unit="%"
            gradient={['#9C27B020', '#7B1FA220']}
          />
        </View>

        {/* Achievement Banner */}
        <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
          <TouchableOpacity style={styles.achievementBanner} activeOpacity={0.9}>
            <LinearGradient
              colors={['#FFD700', '#FFA500', '#FF8C00']}
              style={styles.achievementGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Animated.View style={{ transform: [{ rotate }] }}>
                <MaterialCommunityIcons name="trophy-award" size={36} color="#FFFFFF" />
              </Animated.View>
              <View style={styles.achievementText}>
                <Text style={styles.achievementTitle}>Weekly Warrior</Text>
                <Text style={styles.achievementSubtitle}>Complete 7 days streak to claim!</Text>
              </View>
              <MaterialCommunityIcons name="chevron-right" size={28} color="#FFFFFF" />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Quests Header */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleContainer}>
            <MaterialCommunityIcons name="sword-cross" size={24} color={colors.primary} />
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Active Quests
            </Text>
          </View>
          <TouchableOpacity 
            style={styles.seeAllButton}
            onPress={() => navigation.navigate('Habits')}
          >
            <Text style={[styles.seeAllText, { color: colors.primary }]}>
              View All
            </Text>
            <MaterialCommunityIcons name="arrow-right" size={16} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Habits as Quests */}
        {habits.slice(0, 3).map((habit, index) => (
          <HabitCard key={habit.id} habit={habit} index={index} />
        ))}

        {/* Empty State */}
        {habits.length === 0 && (
          <View style={styles.emptyContainer}>
            <LinearGradient
              colors={[colors.primary + '20', colors.primary + '05']}
              style={styles.emptyGradient}
            >
              <MaterialCommunityIcons name="compass-outline" size={80} color={colors.primary} />
              <Text style={[styles.emptyText, { color: colors.text }]}>
                No Active Quests
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                Begin your journey by creating your first quest
              </Text>

              <TouchableOpacity
                style={[styles.createButton, { backgroundColor: colors.primary }]}
                onPress={() => navigation.navigate('CreateHabit')}
              >
                <MaterialCommunityIcons name="plus-circle" size={20} color="#FFFFFF" />
                <Text style={styles.createButtonText}>Start New Quest</Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        )}

        {/* Daily Bonus Section */}
        <View style={styles.dailyBonus}>
          <LinearGradient
            colors={[colors.primary + '30', colors.primary + '10']}
            style={styles.bonusGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
              <MaterialCommunityIcons name="gift-open" size={40} color={colors.primary} />
            </Animated.View>
            <View style={styles.bonusText}>
              <Text style={[styles.bonusTitle, { color: colors.text }]}>Daily Reward</Text>
              <Text style={[styles.bonusSubtitle, { color: colors.textSecondary }]}>
                Log in tomorrow to claim +50 XP bonus!
              </Text>
            </View>
            <MaterialCommunityIcons name="clock-time-four" size={24} color={colors.primary} />
          </LinearGradient>
        </View>

        {/* Motivational Quote */}
        <View style={styles.quoteContainer}>
          <Text style={[styles.quoteText, { color: colors.textSecondary }]}>
            "The only limit is the one you set yourself."
          </Text>
          <Text style={[styles.quoteAuthor, { color: colors.primary }]}>
            - Daily Challenge
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroGradient: {
    paddingBottom: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  heroSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 20,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 16,
  },
  avatarGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  levelBadge: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    backgroundColor: '#FFD700',
    borderRadius: 15,
    minWidth: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  levelBadgeText: {
    color: '#000',
    fontSize: 12,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  greeting: { fontSize: 12, marginBottom: 2 },
  userName: { fontSize: 20, fontWeight: '700', marginBottom: 2 },
  levelTitle: { fontSize: 12, fontWeight: '600' },
  logoutButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  xpContainer: {
    paddingHorizontal: 20,
  },
  xpHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  xpLevel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  xpText: {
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
    marginBottom: 6,
  },
  xpFill: {
    height: '100%',
    borderRadius: 4,
  },
  xpHint: {
    fontSize: 11,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    gap: 12,
    marginVertical: 20,
  },
  statCard: {
    flex: 1,
    minWidth: '22%',
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  statLabel: { fontSize: 11, fontWeight: '500' },
  achievementBanner: {
    marginHorizontal: 20,
    marginBottom: 24,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 5,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  achievementGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  achievementText: {
    flex: 1,
  },
  achievementTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  achievementSubtitle: {
    color: '#FFFFFF',
    fontSize: 11,
    opacity: 0.9,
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
  sectionTitle: { fontSize: 20, fontWeight: '700' },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: { fontSize: 14, fontWeight: '600' },
  habitCard: {
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
  },
  habitContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  habitInfo: { flex: 1, gap: 8 },
  habitHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  habitIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  habitTitle: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  completedBadge: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  completedBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: 'bold',
  },
  habitDescription: {
    fontSize: 13,
  },
  habitFooter: {
    flexDirection: 'row',
    gap: 16,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  streakText: { fontSize: 12 },
  xpContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  completeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  completeButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  emptyContainer: {
    marginHorizontal: 20,
    marginVertical: 40,
    borderRadius: 24,
    overflow: 'hidden',
  },
  emptyGradient: {
    alignItems: 'center',
    paddingVertical: 60,
    gap: 16,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: '700',
  },
  emptySubtext: {
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 8,
  },
  createButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  dailyBonus: {
    marginHorizontal: 20,
    marginVertical: 16,
    borderRadius: 16,
    overflow: 'hidden',
  },
  bonusGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
  },
  bonusText: {
    flex: 1,
  },
  bonusTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  bonusSubtitle: {
    fontSize: 11,
  },
  quoteContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 32,
    marginBottom: 20,
  },
  quoteText: {
    fontSize: 14,
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  quoteAuthor: {
    fontSize: 12,
    fontWeight: '600',
  },
});