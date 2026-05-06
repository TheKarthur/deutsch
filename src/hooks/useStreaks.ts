import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dv_streaks';

export function useStreaks() {
  const [streaks, setStreaks] = useState<Record<string, number>>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : {};
    } catch (error) {
      console.warn('Error reading localStorage dv_streaks', error);
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(streaks));
    } catch (error) {
      console.warn('Error setting localStorage dv_streaks', error);
    }
  }, [streaks]);

  const incrementStreak = (verbId: string) => {
    setStreaks((prev) => ({
      ...prev,
      [verbId]: (prev[verbId] || 0) + 1,
    }));
  };

  const resetStreak = (verbId: string) => {
    setStreaks((prev) => ({
      ...prev,
      [verbId]: 0,
    }));
  };

  const getStreak = (verbId: string) => {
    return streaks[verbId] || 0;
  };

  return {
    streaks,
    incrementStreak,
    resetStreak,
    getStreak,
  };
}
