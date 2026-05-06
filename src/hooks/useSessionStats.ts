import { useState, useEffect } from 'react';
import type { VerbLevel } from '../data/verbs';

interface DailyStats {
  date: string; // YYYY-MM-DD
  studied: number;
  correct: number;
  incorrect: number;
  byLevel: Record<VerbLevel, { correct: number; incorrect: number }>;
}

const STORAGE_KEY = 'dv_session_stats';

export function useSessionStats() {
  const [stats, setStats] = useState<DailyStats[]>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading dv_session_stats', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch (error) {
      console.warn('Error setting dv_session_stats', error);
    }
  }, [stats]);

  const getTodayString = () => new Date().toISOString().split('T')[0];

  const recordAnswer = (level: VerbLevel, isCorrect: boolean) => {
    setStats((prev) => {
      const today = getTodayString();
      const existingStats = [...prev];
      let todayStat = existingStats.find((s) => s.date === today);

      if (!todayStat) {
        todayStat = {
          date: today,
          studied: 0,
          correct: 0,
          incorrect: 0,
          byLevel: {
            A1: { correct: 0, incorrect: 0 },
            A2: { correct: 0, incorrect: 0 },
            B1: { correct: 0, incorrect: 0 },
            B2: { correct: 0, incorrect: 0 },
            C1: { correct: 0, incorrect: 0 },
            C2: { correct: 0, incorrect: 0 },
          },
        };
        existingStats.push(todayStat);
      }

      todayStat.studied += 1;
      if (isCorrect) {
        todayStat.correct += 1;
        todayStat.byLevel[level].correct += 1;
      } else {
        todayStat.incorrect += 1;
        todayStat.byLevel[level].incorrect += 1;
      }

      return existingStats;
    });
  };

  const getTodayStats = () => {
    const today = getTodayString();
    return stats.find((s) => s.date === today) || null;
  };

  const getDayStreak = () => {
    if (stats.length === 0) return 0;
    
    // Sort by date descending
    const sorted = [...stats].sort((a, b) => b.date.localeCompare(a.date));
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < sorted.length; i++) {
      const statDate = new Date(sorted[i].date + 'T00:00:00');
      const expectedDate = new Date(today);
      expectedDate.setDate(today.getDate() - i); // Allow today to be missing if we check early morning, but here we require strict contiguous.
      
      // Let's just check if the difference in days is exactly `i`. 
      // If the latest stat is NOT today and NOT yesterday, streak is 0.
      if (i === 0) {
        const diffTime = Math.abs(today.getTime() - statDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        if (diffDays > 1) {
          return 0; // Latest study was more than 1 day ago
        }
      } else {
        const prevDate = new Date(sorted[i-1].date + 'T00:00:00');
        const diffTime = Math.abs(prevDate.getTime() - statDate.getTime());
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays > 1) {
          break; // Streak broken
        }
      }
      streak++;
    }
    
    return streak;
  };

  return {
    stats,
    recordAnswer,
    getTodayStats,
    getDayStreak,
  };
}
