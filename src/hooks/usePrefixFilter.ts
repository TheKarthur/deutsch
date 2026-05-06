import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dv_prefix_filter';

export function usePrefixFilter() {
  const [selectedPrefixes, setSelectedPrefixes] = useState<string[]>(() => {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedPrefixes));
  }, [selectedPrefixes]);

  const togglePrefix = (prefix: string) => {
    setSelectedPrefixes(prev => 
      prev.includes(prefix) 
        ? prev.filter(p => p !== prefix)
        : [...prev, prefix]
    );
  };

  const clearPrefixes = () => setSelectedPrefixes([]);

  return { selectedPrefixes, togglePrefix, clearPrefixes };
}
