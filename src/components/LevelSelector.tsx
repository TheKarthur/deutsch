import type { VerbLevel } from '../data/verbs';
import { Scissors } from 'lucide-react';

interface LevelSelectorProps {
  levels: VerbLevel[];
  selectedLevel: string;
  onSelectLevel: (level: string) => void;
  selectedPrefixes?: string[];
  onTogglePrefix?: (prefix: string) => void;
  prefixCounts?: Record<string, number>;
  listName?: string;
}

export function LevelSelector({ 
  levels, 
  selectedLevel, 
  onSelectLevel,
  selectedPrefixes = [],
  onTogglePrefix,
  prefixCounts = {},
  listName
}: LevelSelectorProps) {
  const isList = selectedLevel.startsWith('list:');

  return (
    <div className="flex flex-col items-center mb-8 gap-4">
      <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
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
        
        {isList && listName && (
          <button
            className="px-2.5 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full font-medium transition-all duration-300 flex items-center gap-1 touch-manipulation bg-indigo-500 text-white shadow-lg shadow-indigo-500/30 scale-105"
          >
            {listName}
          </button>
        )}

        {!isList && levels.map((level) => (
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

      {selectedLevel === 'Separáveis' && Object.keys(prefixCounts).length > 0 && onTogglePrefix && (
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 max-w-2xl bg-white/5 p-3 rounded-xl border border-white/10 animate-fade-in-up">
          <button
            onClick={() => {
              // "Todos os prefixos" clears the array. If array is empty, all are selected.
              if (selectedPrefixes.length > 0) {
                 // To clear it, we could call onTogglePrefix repeatedly or have a clear func. 
                 // We will handle 'clear' logic in App via a special case, or just map through selected and toggle them off.
              }
            }}
            className={`px-2 py-1 text-xs rounded-lg font-medium transition-colors touch-manipulation ${
              selectedPrefixes.length === 0
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50'
                : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white border border-transparent'
            }`}
          >
            Todos
          </button>
          
          {Object.entries(prefixCounts).map(([prefix, count]) => (
            <button
              key={prefix}
              onClick={() => onTogglePrefix(prefix)}
              className={`px-2 py-1 text-xs rounded-lg font-medium transition-colors touch-manipulation flex items-center gap-1 ${
                selectedPrefixes.includes(prefix)
                  ? 'bg-amber-500 text-slate-900'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {prefix}- <span className="opacity-70 text-[10px]">({count})</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
