import { useState, useEffect } from 'react';
import { verbs } from '../data/verbs';

const STORAGE_KEY = 'dv_custom_lists';

export interface CustomList {
  id: string;
  name: string;
  icon: string;
  verbIds: string[];
  createdAt: number;
}

export interface BuiltInList {
  id: string;
  name: string;
  icon: string;
  verbIds: string[];
  isBuiltIn: true;
}

const getIds = (infinitiveList: string[]) => {
  return verbs.filter(v => infinitiveList.includes(v.infinitive)).map(v => v.id);
};

export const BUILT_IN_LISTS: BuiltInList[] = [
  {
    id: 'builtin-movimento',
    name: 'Verbos de Movimento',
    icon: '🏃',
    verbIds: getIds(['gehen', 'kommen', 'fahren', 'abfahren', 'umziehen', 'ausgehen', 'mitkommen', 'folgen', 'laufen', 'fliegen']),
    isBuiltIn: true as const
  },
  {
    id: 'builtin-comunicacao',
    name: 'Verbos de Comunicação',
    icon: '💬',
    verbIds: getIds(['sagen', 'sprechen', 'antworten', 'fragen', 'erklären', 'anrufen', 'diskutieren']),
    isBuiltIn: true as const
  },
  {
    id: 'builtin-sentimento',
    name: 'Ações e Pensamentos',
    icon: '💭',
    verbIds: getIds(['denken', 'glauben', 'hoffen', 'vermuten', 'entscheiden', 'fühlen', 'lieben', 'mögen']),
    isBuiltIn: true as const
  },
  {
    id: 'builtin-modais',
    name: 'Verbos Modais',
    icon: '⭐',
    verbIds: getIds(['können', 'müssen', 'wollen', 'dürfen', 'sollen', 'möchten']),
    isBuiltIn: true as const
  },
  {
    id: 'builtin-trennbare',
    name: 'Trennbare mais usados',
    icon: '✂️',
    verbIds: getIds(['anrufen', 'aufstehen', 'einkaufen', 'mitkommen', 'zumachen', 'aufmachen', 'anziehen', 'abholen', 'aufräumen', 'einladen']),
    isBuiltIn: true as const
  }
].filter(list => list.verbIds.length > 0);

export function useCustomLists() {
  const [customLists, setCustomLists] = useState<CustomList[]>(() => {
    try {
      const item = localStorage.getItem(STORAGE_KEY);
      return item ? JSON.parse(item) : [];
    } catch (error) {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customLists));
  }, [customLists]);

  const addList = (name: string, icon: string, verbIds: string[]) => {
    const newList: CustomList = {
      id: `list_${Date.now()}`,
      name,
      icon,
      verbIds,
      createdAt: Date.now()
    };
    setCustomLists(prev => [...prev, newList]);
  };

  const removeList = (id: string) => {
    setCustomLists(prev => prev.filter(l => l.id !== id));
  };

  return { customLists, addList, removeList, BUILT_IN_LISTS };
}
