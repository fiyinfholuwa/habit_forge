import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function ChallengeDetail({ route }) {
  const { habit } = route.params;
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {habit.title}
      </Text>

      <Text style={[styles.desc, { color: colors.textSecondary }]}>
        {habit.description}
      </Text>

      <Text style={{ color: colors.text }}>
        🔥 {habit.streak} day streak
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 10,
  },
  desc: {
    fontSize: 16,
    marginBottom: 20,
  },
});