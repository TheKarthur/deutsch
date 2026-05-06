import type { VerbLevel } from '../data/verbs';
import { Scissors } from 'lucide-react';

interface LevelSelectorProps {
  levels: VerbLevel[];
  selectedLevel: VerbLevel | 'All' | 'Favoritos' | 'Separáveis';
  onSelectLevel: (level: VerbLevel | 'All' | 'Favoritos' | 'Separáveis') => void;
}

export function LevelSelector({ levels, selectedLevel, onSelectLevel }: LevelSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8">
      <button
        onClick={() => onSelectLevel('All')}
        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
          selectedLevel === 'All'
            ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30 scale-105'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
        }`}
      >
        Todos
      </button>
      <button
        onClick={() => onSelectLevel('Favoritos')}
        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-1 ${
          selectedLevel === 'Favoritos'
            ? 'bg-yellow-500 text-slate-900 shadow-lg shadow-yellow-500/30 scale-105'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
        }`}
      >
        ⭐ Favoritos
      </button>
      <button
        onClick={() => onSelectLevel('Separáveis')}
        className={`px-4 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-1 ${
          selectedLevel === 'Separáveis'
            ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/30 scale-105'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
        }`}
      >
        <Scissors size={16} /> Separáveis
      </button>
      {levels.map((level) => (
        <button
          key={level}
          onClick={() => onSelectLevel(level)}
          className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
            selectedLevel === level
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30 scale-105'
              : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
          }`}
        >
          {level}
        </button>
      ))}
    </div>
  );
}
