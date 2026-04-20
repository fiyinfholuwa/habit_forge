// src/screens/rewards/RewardsScreen.jsx
import { useEffect } from 'react';
import { Alert, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function RewardsScreen() {
  const { colors } = useTheme();
  const { points, rewards, loadRewards, purchaseReward } = useHabits();

  useEffect(() => {
    loadRewards();
  }, []);

  const handlePurchase = (reward) => {
    Alert.alert(
      'Purchase Reward',
      `Buy "${reward.title}" for ${reward.cost} points?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Purchase',
          onPress: async () => {
            const result = await purchaseReward(reward.id);
            if (result.success) {
              Alert.alert('Success', 'Reward unlocked!');
            } else {
              Alert.alert('Error', result.error);
            }
          }
        }
      ]
    );
  };

  const RewardCard = ({ reward }) => (
    <TouchableOpacity
      style={[
        styles.rewardCard,
        { backgroundColor: colors.card, borderColor: colors.border },
        points < reward.cost && styles.disabledCard
      ]}
      onPress={() => handlePurchase(reward)}
      disabled={points < reward.cost}
    >
      <Text style={styles.rewardIcon}>{reward.icon}</Text>
      <Text style={[styles.rewardTitle, { color: colors.text }]}>{reward.title}</Text>
      <Text style={[styles.rewardDescription, { color: colors.textSecondary }]}>
        {reward.description}
      </Text>
      <View
        style={[
          styles.costBadge,
          {
            backgroundColor: points >= reward.cost ? colors.success + '20' : colors.error + '20'
          }
        ]}
      >
        <Text
          style={[
            styles.costText,
            { color: points >= reward.cost ? colors.success : colors.error }
          ]}
        >
          {reward.cost} pts
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={[styles.backText, { color: colors.primary }]}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Rewards Store</Text>
        <View style={[styles.pointsBadge, { backgroundColor: colors.gold + '20' }]}>
          <Text style={[styles.pointsText, { color: colors.gold }]}>⭐ {points} pts</Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.rewardsGrid}>
          {rewards.map((reward) => (
            <RewardCard key={reward.id} reward={reward} />
          ))}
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
    paddingBottom: 20,
  },
  backText: { fontSize: 16, fontWeight: '500' },
  headerTitle: { fontSize: 24, fontWeight: '700' },
  pointsBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  pointsText: { fontSize: 14, fontWeight: '600' },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 30 },
  rewardsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  rewardCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    marginBottom: 12,
  },
  disabledCard: { opacity: 0.5 },
  rewardIcon: { fontSize: 40, marginBottom: 12 },
  rewardTitle: { fontSize: 16, fontWeight: '600', marginBottom: 4, textAlign: 'center' },
  rewardDescription: { fontSize: 12, textAlign: 'center', marginBottom: 12 },
  costBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  costText: { fontSize: 12, fontWeight: '600' },
});