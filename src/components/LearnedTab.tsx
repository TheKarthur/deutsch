import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Trophy, CheckSquare, Calendar, Filter as FilterIcon, Scissors } from 'lucide-react';
import type { Verb, VerbLevel } from '../data/verbs';
import type { LearnedCountData } from '../hooks/useLearnedCounts';

interface LearnedTabProps {
  allVerbs: Verb[];
  learnedVerbIds: string[];
  learnedCounts: Record<string, LearnedCountData>;
}

type SortOption = 'count' | 'recent' | 'az';

const LEVELS: VerbLevel[] = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const LEVEL_COLORS: Record<VerbLevel, string> = {
  A1: 'bg-green-500/20 text-green-400 border-green-500/30',
  A2: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  B1: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  B2: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  C1: 'bg-red-500/20 text-red-400 border-red-500/30',
  C2: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

export function LearnedTab({ allVerbs, learnedVerbIds, learnedCounts }: LearnedTabProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<VerbLevel | 'All'>('All');
  const [sortOption, setSortOption] = useState<SortOption>('count');

  // Compute base list of currently learned verbs
  const learnedVerbs = useMemo(() => {
    return allVerbs.filter(v => learnedVerbIds.includes(v.id));
  }, [allVerbs, learnedVerbIds]);

  // Compute Metrics
  const metrics = useMemo(() => {
    const total = learnedVerbs.length;
    
    const levelCounts = learnedVerbs.reduce((acc, v) => {
      acc[v.level] = (acc[v.level] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    let topLevel = 'N/A';
    let maxLevelCount = 0;
    for (const [lvl, count] of Object.entries(levelCounts)) {
      if (count > maxLevelCount) {
        maxLevelCount = count;
        topLevel = lvl;
      }
    }

    let mostReviewedVerb = 'N/A';
    let maxCount = 0;
    learnedVerbs.forEach(v => {
      const data = learnedCounts[v.id];
      if (data && data.count > maxCount) {
        maxCount = data.count;
        mostReviewedVerb = v.infinitive;
      }
    });

    return { total, topLevel, maxLevelCount, mostReviewedVerb, maxCount };
  }, [learnedVerbs, learnedCounts]);

  // Filter and Sort
  const filteredAndSorted = useMemo(() => {
    let result = learnedVerbs;

    if (selectedLevel !== 'All') {
      result = result.filter(v => v.level === selectedLevel);
    }

    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(v => 
        v.infinitive.toLowerCase().includes(term) || 
        v.translation.toLowerCase().includes(term)
      );
    }

    result = [...result].sort((a, b) => {
      const dataA = learnedCounts[a.id];
      const dataB = learnedCounts[b.id];
      
      if (sortOption === 'count') {
        const countA = dataA?.count || 0;
        const countB = dataB?.count || 0;
        return countB - countA;
      } else if (sortOption === 'recent') {
        const dateA = dataA?.firstSeen || '1970-01-01';
        const dateB = dataB?.firstSeen || '1970-01-01';
        return new Date(dateB).getTime() - new Date(dateA).getTime();
      } else { // az
        return a.infinitive.localeCompare(b.infinitive);
      }
    });

    return result;
  }, [learnedVerbs, selectedLevel, searchTerm, sortOption, learnedCounts]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-4xl mx-auto space-y-6"
    >
      {/* Metrics Row */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4">
        <div className="glassmorphism rounded-xl p-3 sm:p-5 flex flex-col justify-center items-center text-center">
          <CheckSquare className="text-primary-400 mb-1 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6" />
          <div className="text-lg sm:text-3xl font-bold text-white">{metrics.total}</div>
          <div className="text-[10px] sm:text-sm text-slate-400 leading-tight">Verbos Aprendidos</div>
        </div>
        
        <div className="glassmorphism rounded-xl p-3 sm:p-5 flex flex-col justify-center items-center text-center">
          <FilterIcon className="text-secondary-400 mb-1 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6" />
          <div className="text-lg sm:text-3xl font-bold text-white">
            {metrics.topLevel !== 'N/A' ? metrics.topLevel : '-'}
          </div>
          <div className="text-[10px] sm:text-sm text-slate-400 leading-tight">
            {metrics.maxLevelCount > 0 ? `${metrics.maxLevelCount} verbos` : 'Nível dominante'}
          </div>
        </div>

        <div className="glassmorphism rounded-xl p-3 sm:p-5 flex flex-col justify-center items-center text-center">
          <Trophy className="text-yellow-400 mb-1 sm:mb-2 w-5 h-5 sm:w-6 sm:h-6" />
          <div className="text-sm sm:text-2xl font-bold text-white truncate w-full px-1 sm:px-2" title={metrics.mostReviewedVerb}>
            {metrics.mostReviewedVerb !== 'N/A' ? metrics.mostReviewedVerb : '-'}
          </div>
          <div className="text-[10px] sm:text-sm text-slate-400 leading-tight">
            {metrics.maxCount > 0 ? `${metrics.maxCount}x revisões` : 'Mais revisado'}
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="glassmorphism rounded-xl p-5 space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Buscar verbo ou tradução..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/50 border border-white/10 focus:border-primary-500 rounded-lg pl-10 pr-4 py-2.5 text-base text-white placeholder-slate-500 outline-none transition-colors"
            />
          </div>
          <div className="flex flex-wrap gap-1.5 bg-slate-900/50 border border-white/10 rounded-lg p-1">
            <button 
              onClick={() => setSortOption('count')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none touch-manipulation ${sortOption === 'count' ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Mais revisados
            </button>
            <button 
              onClick={() => setSortOption('recent')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none touch-manipulation ${sortOption === 'recent' ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              Recentes
            </button>
            <button 
              onClick={() => setSortOption('az')}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors flex-1 sm:flex-none touch-manipulation ${sortOption === 'az' ? 'bg-primary-600 text-white' : 'text-slate-400 hover:text-white'}`}
            >
              A-Z
            </button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
          <button
            onClick={() => setSelectedLevel('All')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              selectedLevel === 'All' ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            Todos
          </button>
          {LEVELS.map(lvl => (
            <button
              key={lvl}
              onClick={() => setSelectedLevel(lvl)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                selectedLevel === lvl ? 'bg-white/20 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {filteredAndSorted.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredAndSorted.map(verb => {
              const data = learnedCounts[verb.id];
              const colorClass = LEVEL_COLORS[verb.level];
              const count = data?.count || 0;
              const dateStr = data?.firstSeen ? new Date(data.firstSeen).toLocaleDateString('pt-BR') : '-';

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={verb.id}
                  className="bg-white/5 border border-white/10 hover:bg-white/10 transition-colors rounded-xl p-4 flex flex-col"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-white">
                      {verb.isSeparable && verb.prefix ? (
                        <>
                          <span className="text-amber-400">{verb.prefix}</span><span className="text-white/50">·</span>{verb.infinitive.substring(verb.prefix.length)}
                        </>
                      ) : (
                        verb.infinitive
                      )}
                    </h3>
                    <div className="flex gap-1">
                      {verb.isSeparable && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full border bg-amber-500/20 text-amber-400 border-amber-500/30 flex items-center gap-1">
                          <Scissors size={10} /> Trennbar
                        </span>
                      )}
                      <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full border ${colorClass}`}>
                        {verb.level}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm flex-1">{verb.translation}</p>
                  
                  <div className="flex justify-between items-end mt-4 pt-3 border-t border-white/5">
                    <div className="flex items-center gap-1 text-xs text-slate-500" title="Aprendido em">
                      <Calendar size={12} /> {dateStr}
                    </div>
                    <div className="flex items-center gap-1 px-2 py-1 bg-primary-500/20 text-primary-300 rounded-md text-xs font-bold border border-primary-500/30">
                      ✓ {count}x
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      ) : (
        <div className="glassmorphism rounded-2xl p-12 text-center">
          <CheckSquare className="text-slate-600 mx-auto mb-4" size={48} />
          <h3 className="text-xl font-medium text-white mb-2">Nenhum verbo encontrado</h3>
          <p className="text-slate-400">
            {learnedVerbs.length === 0 
              ? "Você ainda não tem verbos aprendidos. Continue estudando para ver seu progresso aqui!" 
              : "Nenhum verbo corresponde aos filtros atuais."}
          </p>
        </div>
      )}
    </motion.div>
  );
}
