// src/constants/config.js
export const API_CONFIG = {
  baseURL: 'https://your-laravel-api.com/api',
  timeout: 10000,
  useMock: true, // Set to false when connecting to real API
};

export const HABIT_TYPES = {
  TIMER: 'timer',
  COUNTER: 'counter',
  DURATION: 'duration',
  CHECKLIST: 'checklist',
  VALUE: 'value',
  BOOLEAN: 'boolean',
};

export const FREQUENCY_TYPES = {
  DAILY: 'daily',
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  ONE_TIME: 'one_time',
  CUSTOM: 'custom',
  RECURRING: 'recurring',
};

export const SUBSCRIPTION_PLANS = {
  FREE: 'free',
  PRO: 'pro',
  PREMIUM: 'premium',
  FAMILY: 'family',
  LIFETIME: 'lifetime',
};