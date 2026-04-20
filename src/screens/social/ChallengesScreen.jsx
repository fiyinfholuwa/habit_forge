// src/screens/social/ChallengesScreen.jsx
import { useEffect, useState } from 'react';
import { Alert, FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useHabits } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';

export default function ChallengesScreen() {
  const { colors } = useTheme();
  const { challenges, loadChallenges, joinChallenge } = useHabits();
  const [activeTab, setActiveTab] = useState('active');

  useEffect(() => { loadChallenges(); }, []);

  const handleJoin = (challenge) => {
    Alert.alert('Join Challenge', `Join "${challenge.title}"?`, [{ text: 'Cancel', style: 'cancel' }, { text: 'Join', onPress: async () => { const result = await joinChallenge(challenge.id); if (result.success) Alert.alert('Success', 'You joined the challenge!'); else Alert.alert('Error', result.error); } }]);
  };

  const ChallengeCard = ({ challenge }) => {
    const progress = (challenge.progress / challenge.target) * 100;
    return (
      <View style={[styles.challengeCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.challengeHeader}><Text style={[styles.challengeTitle, { color: colors.text }]}>{challenge.title}</Text><View style={[styles.rewardBadge, { backgroundColor: colors.gold + '20' }]}><Text style={[styles.rewardText, { color: colors.gold }]}>🎁 {challenge.reward} pts</Text></View></View>
        <Text style={[styles.challengeDescription, { color: colors.textSecondary }]}>{challenge.description}</Text>
        <View style={styles.progressContainer}><View style={[styles.progressBar, { backgroundColor: colors.border }]}><View style={[styles.progressFill, { width: `${progress}%`, backgroundColor: colors.primary }]} /></View><Text style={[styles.progressText, { color: colors.textSecondary }]}>{challenge.progress}/{challenge.target} completed</Text></View>
        <View style={styles.challengeFooter}><View style={styles.challengeMeta}><Text style={[styles.metaText, { color: colors.textSecondary }]}>👥 {challenge.participants}</Text><Text style={[styles.metaText, { color: colors.textSecondary }]}>📅 {challenge.endDate}</Text></View>{!challenge.joined && (<TouchableOpacity style={[styles.joinButton, { backgroundColor: colors.primary }]} onPress={() => handleJoin(challenge)}><Text style={styles.joinButtonText}>Join</Text></TouchableOpacity>)}</View>
      </View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <View style={styles.header}><Text style={[styles.headerTitle, { color: colors.text }]}>Challenges</Text><Text style={[styles.headerSubtitle, { color: colors.textSecondary }]}>Complete challenges to earn rewards</Text></View>
      <FlatList data={challenges} renderItem={({ item }) => <ChallengeCard challenge={item} />} keyExtractor={(item) => item.id.toString()} contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 }, header: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20 }, headerTitle: { fontSize: 28, fontWeight: '700', marginBottom: 4 }, headerSubtitle: { fontSize: 14 }, listContent: { paddingHorizontal: 20, paddingBottom: 20 }, challengeCard: { padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 12 }, challengeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }, challengeTitle: { fontSize: 18, fontWeight: '600', flex: 1 }, rewardBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }, rewardText: { fontSize: 12, fontWeight: '600' }, challengeDescription: { fontSize: 14, marginBottom: 12, lineHeight: 20 }, progressContainer: { marginBottom: 12 }, progressBar: { height: 8, borderRadius: 4, overflow: 'hidden', marginBottom: 4 }, progressFill: { height: '100%', borderRadius: 4 }, progressText: { fontSize: 12 }, challengeFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, challengeMeta: { flexDirection: 'row', gap: 16 }, metaText: { fontSize: 12 }, joinButton: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 8 }, joinButtonText: { color: '#FFFFFF', fontWeight: '600' },
});