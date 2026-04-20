// src/navigation/AppNavigator.jsx (Updated)
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import CreateHabitScreen from '../screens/habits/CreateHabitScreen';
import HabitDetailScreen from '../screens/habits/HabitDetailScreen';
import NotificationsScreen from '../screens/notifications/NotificationsScreen';
import PremiumScreen from '../screens/premium/PremiumScreen';
import RewardsScreen from '../screens/rewards/RewardsScreen';
import ChallengeDetailScreen from '../screens/social/ChallengeDetailScreen';
import LeaderboardScreen from '../screens/social/LeaderboardScreen';
import AuthNavigator from './AuthNavigator';
import MainTabNavigator from './MainTabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Auth" component={AuthNavigator} />
      ) : (
        <>
          <Stack.Screen name="MainTabs" component={MainTabNavigator} />
          <Stack.Screen name="CreateHabit" component={CreateHabitScreen} />
          <Stack.Screen name="HabitDetail" component={HabitDetailScreen} />
          <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
          <Stack.Screen name="Rewards" component={RewardsScreen} />
          <Stack.Screen name="Notifications" component={NotificationsScreen} />
          <Stack.Screen name="Premium" component={PremiumScreen} />
          <Stack.Screen name="ChallengeDetail" component={ChallengeDetailScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}