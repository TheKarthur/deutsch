import { useState, useEffect } from 'react';

const STORAGE_KEY = 'deutsch_learned_verbs';

export function useLearnedVerbs() {
  const [learnedVerbs, setLearnedVerbs] = useState<string[]>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(learnedVerbs));
    } catch (error) {
      console.warn('Error setting localStorage', error);
    }
  }, [learnedVerbs]);

  const markAsLearned = (verbId: string) => {
    setLearnedVerbs((prev) => {
      if (!prev.includes(verbId)) {
        return [...prev, verbId];
      }
      return prev;
    });
  };

  const markAsUnlearned = (verbId: string) => {
    setLearnedVerbs((prev) => prev.filter(id => id !== verbId));
  };

  const isLearned = (verbId: string) => {
    return learnedVerbs.includes(verbId);
  };

  const clearLearned = () => {
    setLearnedVerbs([]);
  };

  return {
    learnedVerbs,
    markAsLearned,
    markAsUnlearned,
    isLearned,
    clearLearned
  };
}
