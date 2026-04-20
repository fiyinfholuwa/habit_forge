// src/services/mockApi.js
let habits = [
  { id: 1, title: 'Morning Meditation', description: '10 minutes of mindfulness', habit_type: 'timer', frequency: 'daily', target_value: 10, target_unit: 'minutes', streak: 5, completed: false, difficulty: 'easy', xp: 10, progress: 0, status: 'pending' },
  { id: 2, title: 'Daily Push-ups', description: 'Complete 50 push-ups', habit_type: 'counter', frequency: 'daily', target_value: 50, target_unit: 'reps', streak: 3, completed: false, difficulty: 'medium', xp: 20, progress: 0, status: 'pending' },
  { id: 3, title: 'No Phone After 9 PM', description: 'No screen time after 9 PM', habit_type: 'duration', frequency: 'daily', target_value: 9, target_unit: 'hours', streak: 7, completed: false, difficulty: 'hard', xp: 30, progress: 0, status: 'pending' },
];

let challenges = [
  { id: 1, title: '7 Day Streak', description: 'Complete any habit for 7 days straight', progress: 0, target: 7, reward: 100, participants: 234, joined: false, endDate: 'Dec 31, 2024' },
  { id: 2, title: 'Morning Person', description: 'Complete morning meditation 5 times', progress: 0, target: 5, reward: 50, participants: 156, joined: false, endDate: 'Dec 25, 2024' },
  { id: 3, title: 'Hydration Hero', description: 'Log water intake 10 times', progress: 0, target: 10, reward: 75, participants: 89, joined: false, endDate: 'Dec 20, 2024' },
];

let friends = [
  { id: 2, name: 'Jane Smith', avatar: '👩', streak: 15, habits: 8, isOnline: true, status: 'accepted' },
  { id: 3, name: 'Mike Johnson', avatar: '👨', streak: 7, habits: 5, isOnline: false, status: 'accepted' },
];

let friendRequests = [
  { id: 5, name: 'Tom Brown', avatar: '👨', receivedAt: new Date() },
];

let leaderboard = [
  { id: 1, name: 'Sarah Wilson', avatar: '👩', points: 1250, streak: 45, rank: 1 },
  { id: 2, name: 'Mike Johnson', avatar: '👨', points: 980, streak: 28, rank: 2 },
  { id: 3, name: 'Jane Smith', avatar: '👩', points: 870, streak: 21, rank: 3 },
];

let rewards = [
  { id: 1, title: 'Dark Theme', description: 'Unlock dark mode', cost: 200, icon: '🌙', type: 'theme' },
  { id: 2, title: 'Custom Icon', description: 'Change app icon', cost: 150, icon: '🖼️', type: 'icon' },
  { id: 3, title: '1 Week Premium', description: 'Free premium for 7 days', cost: 500, icon: '👑', type: 'premium' },
];

let userPoints = 350;
let userLevel = 3;

export const mockApi = {
  '/auth/login': { post: async (data) => ({ data: { token: 'mock-token-' + Date.now(), user: { id: 1, name: data.email.split('@')[0], email: data.email, plan: 'free', points: userPoints, level: userLevel } } }) },
  '/auth/register': { post: async (data) => ({ data: { token: 'mock-token-' + Date.now(), user: { id: 1, name: data.name, email: data.email, plan: 'free', points: 0, level: 1 } } }) },
  '/auth/verify-otp': { post: async () => ({ data: { success: true } }) },
  '/auth/forgot-password': { post: async () => ({ data: { message: 'Reset link sent' } }) },
  '/auth/reset-password': { post: async () => ({ data: { success: true } }) },
  '/auth/logout': { post: async () => ({ data: { success: true } }) },
  
  '/habits': { 
    get: async () => ({ data: { habits } }),
    post: async (data) => {
      const newHabit = { ...data, id: habits.length + 1, streak: 0, completed: false, progress: 0, status: 'pending' };
      habits.push(newHabit);
      return { data: { habit: newHabit } };
    }
  },
  
  '/habits/1/complete': { post: async (data) => {
    const habit = habits.find(h => h.id === 1);
    habit.progress = data.progress_value;
    if (data.progress_value >= habit.target_value) {
      habit.completed = true;
      habit.status = 'completed';
      userPoints += habit.xp;
      return { data: { pointsEarned: habit.xp, habit } };
    }
    return { data: { pointsEarned: 0, habit } };
  }},
  
  '/challenges': { get: async () => ({ data: { challenges } }) },
  '/challenges/1/join': { post: async () => {
    const challenge = challenges.find(c => c.id === 1);
    challenge.joined = true;
    challenge.participants += 1;
    return { data: { message: 'Joined challenge!' } };
  }},
  
  '/friends': { get: async () => ({ data: { friends, requests: friendRequests } }) },
  '/friends/request/2': { post: async () => ({ data: { success: true } }) },
  '/friends/accept/5': { post: async () => {
    const accepted = friendRequests.find(r => r.id === 5);
    friends.push({ ...accepted, status: 'accepted' });
    friendRequests = friendRequests.filter(r => r.id !== 5);
    return { data: { success: true } };
  }},
  
  '/leaderboard': { get: async () => ({ data: { users: leaderboard } }) },
  '/rewards': { get: async () => ({ data: { rewards } }) },
  '/rewards/1/purchase': { post: async () => {
    userPoints -= 200;
    return { data: { success: true, cost: 200, reward: rewards[0] } };
  }},
  
  '/subscriptions': { post: async (data) => ({ data: { user: { plan: data.plan_id, points: userPoints, level: userLevel } } }) },
};