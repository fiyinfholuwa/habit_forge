// src/screens/social/LeaderboardScreen.jsx
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function LeaderboardScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const { leaderboard, loadLeaderboard } = useHabits();
  const [period, setPeriod] = useState('weekly');
  const [mockLeaderboard, setMockLeaderboard] = useState([]);
  const [isMockMode, setIsMockMode] = useState(true);

  // Mock user data for simulation
  const mockUsers = [
    { id: 1, name: 'You', streak: 45, habits: 12, points: 2840, avatar: 'Y', isCurrentUser: true },
    { id: 2, name: 'Sarah Wilson', streak: 38, habits: 10, points: 2450, avatar: 'S', isCurrentUser: false },
    { id: 3, name: 'Mike Chen', streak: 42, habits: 15, points: 3120, avatar: 'M', isCurrentUser: false },
    { id: 4, name: 'Emma Davis', streak: 30, habits: 8, points: 1980, avatar: 'E', isCurrentUser: false },
    { id: 5, name: 'James Brown', streak: 25, habits: 7, points: 1650, avatar: 'J', isCurrentUser: false },
    { id: 6, name: 'Lisa Anderson', streak: 28, habits: 9, points: 1820, avatar: 'L', isCurrentUser: false },
    { id: 7, name: 'David Lee', streak: 20, habits: 6, points: 1450, avatar: 'D', isCurrentUser: false },
    { id: 8, name: 'Maria Garcia', streak: 22, habits: 7, points: 1580, avatar: 'M', isCurrentUser: false },
    { id: 9, name: 'Tom Wilson', streak: 18, habits: 5, points: 1290, avatar: 'T', isCurrentUser: false },
    { id: 10, name: 'Rachel Green', streak: 15, habits: 4, points: 1120, avatar: 'R', isCurrentUser: false },
    { id: 11, name: 'Peter Parker', streak: 12, habits: 3, points: 980, avatar: 'P', isCurrentUser: false },
    { id: 12, name: 'Natasha Romanoff', streak: 10, habits: 3, points: 850, avatar: 'N', isCurrentUser: false },
  ];

  // Generate leaderboard based on period
  const generateMockLeaderboard = (periodType) => {
    let multiplier = 1;
    switch (periodType) {
      case 'weekly':
        multiplier = 1;
        break;
      case 'monthly':
        multiplier = 4;
        break;
      case 'allTime':
        multiplier = 12;
        break;
      default:
        multiplier = 1;
    }
    
    const sorted = mockUsers
      .map((user) => ({
        ...user,
        points: Math.floor(user.points * multiplier * (user.isCurrentUser ? 1 : (0.8 + Math.random() * 0.4))),
      }))
      .sort((a, b) => b.points - a.points)
      .map((user, index) => ({ ...user, rank: index + 1 }));
    
    return sorted;
  };

  useEffect(() => {
    if (isMockMode) {
      const data = generateMockLeaderboard(period);
      setMockLeaderboard(data);
    } else {
      loadLeaderboard(period).catch(err => {
        console.error('Failed to load leaderboard:', err);
        const data = generateMockLeaderboard(period);
        setMockLeaderboard(data);
      });
    }
  }, [period, isMockMode]);

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return '#FFD700';
      case 2: return '#C0C0C0';
      case 3: return '#CD7F32';
      default: return colors.textSecondary;
    }
  };

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return <MaterialCommunityIcons name="crown" size={20} color="#FFD700" />;
      case 2: return <MaterialCommunityIcons name="medal" size={20} color="#C0C0C0" />;
      case 3: return <MaterialCommunityIcons name="medal" size={20} color="#CD7F32" />;
      default: return null;
    }
  };

  const LeaderboardItem = ({ item, isCurrentUser = false }) => {
    if (!item) return null;
    const rank = item.rank || 999;
    const rankColor = getRankColor(rank);
    
    return (
      <LinearGradient
        colors={isCurrentUser ? [colors.primary + '20', colors.primary + '10'] : [colors.card, colors.card]}
        style={[
          styles.leaderboardItem, 
          { 
            borderColor: isCurrentUser ? colors.primary : (rank <= 3 ? rankColor : colors.border),
            borderWidth: isCurrentUser ? 2 : (rank <= 3 ? 1 : 1),
          }
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View style={styles.rankContainer}>
          {rank <= 3 ? (
            getRankIcon(rank)
          ) : (
            <Text style={[styles.rankNumber, { color: rankColor }]}>{rank}</Text>
          )}
        </View>
        
        <View style={styles.userInfo}>
          <LinearGradient
            colors={isCurrentUser ? [colors.primary, colors.primary + '80'] : (rank <= 3 ? [rankColor, rankColor + '80'] : [colors.primary, colors.primary + '80'])}
            style={[styles.userAvatarGradient, isCurrentUser && styles.currentUserAvatar]}
          >
            <Text style={styles.userAvatarText}>
              {item.name?.charAt(0)?.toUpperCase() || item.avatar || 'U'}
            </Text>
          </LinearGradient>
          
          <View style={styles.userDetails}>
            <View style={styles.userNameRow}>
              <Text style={[styles.userName, { color: colors.text }]}>{item.name}</Text>
              {isCurrentUser && (
                <View style={[styles.youBadge, { backgroundColor: colors.primary }]}>
                  <Text style={styles.youBadgeText}>You</Text>
                </View>
              )}
            </View>
            <View style={styles.userStats}>
              <View style={styles.userStat}>
                <MaterialCommunityIcons name="fire" size={10} color="#FF6B6B" />
                <Text style={[styles.userStatText, { color: colors.textSecondary }]}>
                  {item.streak || 0} days
                </Text>
              </View>
              <View style={styles.userStat}>
                <MaterialCommunityIcons name="checkbox-marked" size={10} color="#4CAF50" />
                <Text style={[styles.userStatText, { color: colors.textSecondary }]}>
                  {item.habits || 0} habits
                </Text>
              </View>
            </View>
          </View>
        </View>
        
        <View style={styles.pointsContainer}>
          <Text style={[styles.userPoints, { color: rank <= 3 ? rankColor : colors.primary }]}>
            {item.points || 0}
          </Text>
          <Text style={[styles.pointsLabel, { color: colors.textSecondary }]}>XP</Text>
        </View>
      </LinearGradient>
    );
  };

  const TopThreeRow = () => {
    if (!mockLeaderboard || mockLeaderboard.length === 0) return null;
    
    // Get top 3 excluding current user
    const topThree = mockLeaderboard.filter(u => !u.isCurrentUser).slice(0, 3);
    
    if (topThree.length === 0) return null;
    
    return (
      <View style={styles.topThreeRow}>
        <Text style={[styles.topThreeTitle, { color: colors.textSecondary }]}> Top Players</Text>
        <View style={styles.topThreeRowContainer}>
          {topThree.map((user, index) => (
            <View key={user.id} style={styles.topThreeRowItem}>
              <LinearGradient
                colors={index === 0 ? ['#FFD700', '#FFA500'] : (index === 1 ? ['#C0C0C0', '#A9A9A9'] : ['#CD7F32', '#B8860B'])}
                style={styles.topThreeRowAvatar}
              >
                <Text style={styles.topThreeRowAvatarText}>
                  {user.name?.charAt(0)?.toUpperCase() || 'U'}
                </Text>
              </LinearGradient>
              <Text style={[styles.topThreeRowName, { color: colors.text }]} numberOfLines={1}>{user.name}</Text>
              <Text style={[styles.topThreeRowPoints, { color: colors.primary }]}>{user.points} XP</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const currentUser = mockLeaderboard.find(u => u && u.isCurrentUser);
  const otherUsers = mockLeaderboard.filter(u => u && !u.isCurrentUser);

  // Build display list: Current user first, then everyone else
  const getDisplayData = () => {
    const displayData = [];
    
    // Add current user at the top (always)
    if (currentUser) {
      displayData.push({ type: 'current', data: currentUser });
    }
    
    // Add separator
    displayData.push({ type: 'separator' });
    
    // Add all other users in rank order
    otherUsers.forEach(user => {
      displayData.push({ type: 'user', data: user });
    });
    
    return displayData;
  };

  const renderItem = ({ item }) => {
    if (item.type === 'current') {
      return <LeaderboardItem item={item.data} isCurrentUser={true} />;
    } else if (item.type === 'separator') {
      return null; // No separator, just spacing
    } else if (item.type === 'user') {
      return <LeaderboardItem item={item.data} isCurrentUser={false} />;
    }
    return null;
  };

  const displayData = getDisplayData();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <MaterialCommunityIcons name="trophy" size={24} color={colors.primary} />
          <Text style={[styles.headerTitle, { color: colors.text }]}>Leaderboard</Text>
        </View>
        <View style={{ width: 40 }} />
      </View>

      {/* Demo Mode Indicator */}
      <View style={[styles.demoBadge, { backgroundColor: colors.primary + '20' }]}>
        <MaterialCommunityIcons name="information" size={14} color={colors.primary} />
        <Text style={[styles.demoText, { color: colors.primary }]}>Demo Mode - Simulated Data</Text>
      </View>

      <View style={styles.periodContainer}>
        {['weekly', 'monthly', 'allTime'].map((p) => (
          <TouchableOpacity
            key={p}
            style={[
              styles.periodButton,
              period === p && { backgroundColor: colors.primary }
            ]}
            onPress={() => setPeriod(p)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.periodText,
                { color: period === p ? '#FFFFFF' : colors.textSecondary }
              ]}
            >
              {p === 'weekly' ? 'This Week' : p === 'monthly' ? 'This Month' : 'All Time'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={displayData}
        renderItem={renderItem}
        keyExtractor={(item, index) => `${item.type}-${index}`}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<TopThreeRow />}
      />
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
    paddingBottom: 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: { fontSize: 24, fontWeight: '700' },
  demoBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginHorizontal: 20,
    marginBottom: 12,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'center',
  },
  demoText: {
    fontSize: 11,
    fontWeight: '500',
  },
  periodContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodText: { fontSize: 14, fontWeight: '500' },
  topThreeRow: {
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  topThreeTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  topThreeRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: 12,
  },
  topThreeRowItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
  },
  topThreeRowAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  topThreeRowAvatarText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  topThreeRowName: {
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },
  topThreeRowPoints: {
    fontSize: 10,
    fontWeight: '500',
  },
  listContent: { 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  leaderboardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 8,
  },
  rankContainer: { 
    width: 45, 
    alignItems: 'center' 
  },
  rankNumber: { 
    fontSize: 16, 
    fontWeight: '700' 
  },
  userInfo: { 
    flex: 1, 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 10 
  },
  userAvatarGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  currentUserAvatar: {
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  userAvatarText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userDetails: {
    flex: 1,
  },
  userNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  userName: { 
    fontSize: 14, 
    fontWeight: '600',
  },
  youBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  youBadgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  userStats: {
    flexDirection: 'row',
    gap: 10,
  },
  userStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  userStatText: { 
    fontSize: 10,
  },
  pointsContainer: {
    alignItems: 'flex-end',
  },
  userPoints: { 
    fontSize: 16, 
    fontWeight: '700' 
  },
  pointsLabel: {
    fontSize: 9,
  },
});