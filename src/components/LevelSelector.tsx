import type { VerbLevel } from '../data/verbs';
import { Scissors } from 'lucide-react';

interface LevelSelectorProps {
  levels: VerbLevel[];
  selectedLevel: VerbLevel | 'All' | 'Favoritos' | 'Separáveis';
  onSelectLevel: (level: VerbLevel | 'All' | 'Favoritos' | 'Separáveis') => void;
}

export function LevelSelector({ levels, selectedLevel, onSelectLevel }: LevelSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-8">
      <button
        onClick={() => onSelectLevel('All')}
        className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full font-medium transition-all duration-300 touch-manipulation ${
          selectedLevel === 'All'
            ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30 scale-105'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
        }`}
      >
        Todos
      </button>
      <button
        onClick={() => onSelectLevel('Favoritos')}
        className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full font-medium transition-all duration-300 flex items-center gap-1 touch-manipulation ${
          selectedLevel === 'Favoritos'
            ? 'bg-yellow-500 text-slate-900 shadow-lg shadow-yellow-500/30 scale-105'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
        }`}
      >
        ⭐ Favoritos
      </button>
      <button
        onClick={() => onSelectLevel('Separáveis')}
        className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full font-medium transition-all duration-300 flex items-center gap-1 touch-manipulation ${
          selectedLevel === 'Separáveis'
            ? 'bg-amber-500 text-slate-900 shadow-lg shadow-amber-500/30 scale-105'
            : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:text-white'
        }`}
      >
        <Scissors className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Separáveis
      </button>
      {levels.map((level) => (
        <button
          key={level}
          onClick={() => onSelectLevel(level)}
          className={`px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full font-medium transition-all duration-300 touch-manipulation ${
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
