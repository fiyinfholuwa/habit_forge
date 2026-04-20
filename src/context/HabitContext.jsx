// src/context/HabitContext.jsx
import { createContext, useCallback, useContext, useState } from 'react';
import api from '../services/api';

const HabitContext = createContext();

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (!context) throw new Error('useHabits must be used within HabitProvider');
  return context;
};

export const HabitProvider = ({ children }) => {
  const [habits, setHabits] = useState([]);
  const [currentHabit, setCurrentHabit] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [rewards, setRewards] = useState([]);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [achievements, setAchievements] = useState([]);
  const [subscription, setSubscription] = useState({ plan: 'free', expiresAt: null });

  const loadHabits = useCallback(async () => {
    try {
      const response = await api.get('/habits');
      setHabits(response.data.habits || []);
    } catch (error) {
      console.error('Failed to load habits:', error);
    }
  }, []);

  const createHabit = async (habitData) => {
    try {
      const response = await api.post('/habits', habitData);
      setHabits(prev => [response.data.habit, ...prev]);
      return { success: true, habit: response.data.habit };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const updateHabit = async (habitId, habitData) => {
    try {
      const response = await api.put(`/habits/${habitId}`, habitData);
      setHabits(prev => prev.map(h => h.id === habitId ? response.data.habit : h));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const deleteHabit = async (habitId) => {
    try {
      await api.delete(`/habits/${habitId}`);
      setHabits(prev => prev.filter(h => h.id !== habitId));
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const completeHabit = async (habitId, progressData) => {
    try {
      const response = await api.post(`/habits/${habitId}/complete`, progressData);
      const { pointsEarned, habit } = response.data;
      setHabits(prev => prev.map(h => h.id === habitId ? habit : h));
      addPoints(pointsEarned);
      return { success: true, pointsEarned };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const addPoints = (amount) => {
    setPoints(prev => {
      const newPoints = prev + amount;
      const newLevel = Math.floor(newPoints / 100) + 1;
      if (newLevel > level) setLevel(newLevel);
      return newPoints;
    });
  };

  const loadChallenges = async () => {
    try {
      const response = await api.get('/challenges');
      setChallenges(response.data.challenges || []);
    } catch (error) {
      console.error('Failed to load challenges:', error);
    }
  };

  const joinChallenge = async (challengeId) => {
    try {
      const response = await api.post(`/challenges/${challengeId}/join`);
      setChallenges(prev => prev.map(c => c.id === challengeId ? { ...c, joined: true, participants: c.participants + 1 } : c));
      return { success: true, message: response.data.message };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const loadFriends = async () => {
    try {
      const response = await api.get('/friends');
      setFriends(response.data.friends || []);
      setFriendRequests(response.data.requests || []);
    } catch (error) {
      console.error('Failed to load friends:', error);
    }
  };

  const sendFriendRequest = async (userId) => {
    try {
      await api.post(`/friends/request/${userId}`);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const acceptFriendRequest = async (requestId) => {
    try {
      await api.post(`/friends/accept/${requestId}`);
      await loadFriends();
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const loadLeaderboard = async (period = 'weekly') => {
    try {
      const response = await api.get(`/leaderboard?period=${period}`);
      setLeaderboard(response.data.users || []);
    } catch (error) {
      console.error('Failed to load leaderboard:', error);
    }
  };

  const loadRewards = async () => {
    try {
      const response = await api.get('/rewards');
      setRewards(response.data.rewards || []);
    } catch (error) {
      console.error('Failed to load rewards:', error);
    }
  };

  const purchaseReward = async (rewardId) => {
    try {
      const response = await api.post(`/rewards/${rewardId}/purchase`);
      setPoints(prev => prev - response.data.cost);
      return { success: true, reward: response.data.reward };
    } catch (error) {
      return { success: false, error: error.response?.data?.message };
    }
  };

  const value = {
    habits,
    currentHabit,
    challenges,
    friends,
    friendRequests,
    leaderboard,
    rewards,
    points,
    level,
    achievements,
    subscription,
    loadHabits,
    createHabit,
    updateHabit,
    deleteHabit,
    completeHabit,
    addPoints,
    loadChallenges,
    joinChallenge,
    loadFriends,
    sendFriendRequest,
    acceptFriendRequest,
    loadLeaderboard,
    loadRewards,
    purchaseReward,
  };

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>;
};