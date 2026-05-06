import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dv_favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.warn('Error reading localStorage dv_favorites', error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.warn('Error setting localStorage dv_favorites', error);
    }
  }, [favorites]);

  const toggleFavorite = (verbId: string) => {
    setFavorites((prev) => {
      if (prev.includes(verbId)) {
        return prev.filter((id) => id !== verbId);
      } else {
        return [...prev, verbId];
      }
    });
  };

  const isFavorite = (verbId: string) => {
    return favorites.includes(verbId);
  };

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}
