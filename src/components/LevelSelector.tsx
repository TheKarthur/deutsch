import type { VerbLevel } from '../data/verbs';

interface LevelSelectorProps {
  levels: VerbLevel[];
  selectedLevel: VerbLevel | 'All';
  onSelectLevel: (level: VerbLevel | 'All') => void;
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
