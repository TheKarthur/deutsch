import { useState, useEffect } from 'react';

export interface LearnedCountData {
  count: number;
  firstSeen: string;
}

const STORAGE_KEY = 'dv_learned_counts';

export function useLearnedCounts() {
  const [learnedCounts, setLearnedCounts] = useState<Record<string, LearnedCountData>>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : {};
    } catch (error) {
      console.warn('Error reading dv_learned_counts', error);
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(learnedCounts));
    } catch (error) {
      console.warn('Error setting dv_learned_counts', error);
    }
  }, [learnedCounts]);

  const recordKnow = (verbId: string) => {
    setLearnedCounts((prev) => {
      const existing = prev[verbId];
      if (existing) {
        return {
          ...prev,
          [verbId]: {
            ...existing,
            count: existing.count + 1,
          },
        };
      } else {
        return {
          ...prev,
          [verbId]: {
            count: 1,
            firstSeen: new Date().toISOString().split('T')[0],
          },
        };
      }
    });
  };

  const getCountData = (verbId: string) => {
    return learnedCounts[verbId] || null;
  };

  return {
    learnedCounts,
    recordKnow,
    getCountData,
  };
}
