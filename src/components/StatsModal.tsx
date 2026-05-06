import { motion, AnimatePresence } from 'framer-motion';
import { X, Flame, CheckCircle, XCircle, Target, Scissors } from 'lucide-react';

interface StatsModalProps {
  isOpen: boolean;
  onClose: () => void;
  studiedToday: number;
  correctToday: number;
  incorrectToday: number;
  streakDays: number;
  byLevel: Record<string, { correct: number; incorrect: number }> | null;
  learnedSeparablesCount: number;
  totalSeparables: number;
}

export function StatsModal({
  isOpen,
  onClose,
  studiedToday,
  correctToday,
  incorrectToday,
  streakDays,
  byLevel,
  learnedSeparablesCount,
  totalSeparables,
}: StatsModalProps) {
  if (!isOpen) return null;

  const totalAnswers = correctToday + incorrectToday;
  const accuracy = totalAnswers > 0 ? Math.round((correctToday / totalAnswers) * 100) : 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-[calc(100%-2rem)] sm:w-full max-w-md glassmorphism rounded-2xl p-4 sm:p-6 shadow-2xl overflow-hidden"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Target className="text-primary-400" /> Estatísticas
            </h2>
            <button
              onClick={onClose}
              className="p-3 sm:p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors touch-manipulation"
            >
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center">
              <div className="text-sm text-slate-400 mb-1">Estudados Hoje</div>
              <div className="text-3xl font-bold text-white">{studiedToday}</div>
            </div>
            
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4 flex flex-col items-center justify-center">
              <div className="text-sm text-orange-400 mb-1 flex items-center gap-1">
                <Flame size={14} /> Ofensiva
              </div>
              <div className="text-3xl font-bold text-orange-400">{streakDays} <span className="text-sm font-normal">dias</span></div>
            </div>

            <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex flex-col items-center justify-center">
              <div className="text-sm text-green-400 mb-1 flex items-center gap-1">
                <CheckCircle size={14} /> Precisão
              </div>
              <div className="text-3xl font-bold text-green-400">{accuracy}%</div>
            </div>

            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex flex-col items-center justify-center">
              <div className="text-sm text-red-400 mb-1 flex items-center gap-1">
                <XCircle size={14} /> Erros
              </div>
              <div className="text-3xl font-bold text-red-400">{incorrectToday}</div>
            </div>
          </div>

          <h3 className="text-lg font-medium text-slate-200 mb-4">Desempenho por Nível Hoje</h3>
          
          <div className="space-y-3 min-h-[120px]">
            {byLevel && Object.entries(byLevel).map(([level, stats]) => {
              const total = stats.correct + stats.incorrect;
              if (total === 0) return null;
              
              const correctPct = Math.round((stats.correct / total) * 100);
              
              return (
                <div key={level} className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm">
                  <div className="w-8 font-bold text-slate-300">{level}</div>
                  <div className="flex-1 h-3 bg-slate-800 rounded-full overflow-hidden flex">
                    <div 
                      className="h-full bg-green-500" 
                      style={{ width: `${correctPct}%` }}
                    />
                    <div 
                      className="h-full bg-red-500" 
                      style={{ width: `${100 - correctPct}%` }}
                    />
                  </div>
                  <div className="w-12 text-right text-slate-400">{correctPct}%</div>
                </div>
              );
            })}
            
            {!byLevel || Object.values(byLevel).every(s => s.correct + s.incorrect === 0) ? (
              <div className="text-center text-slate-500 py-4 italic">
                Nenhum verbo respondido hoje.
              </div>
            ) : null}
          </div>

          <div className="mt-8 bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-amber-400">
              <Scissors size={18} />
              <span className="font-medium">Trennbare Verben</span>
            </div>
            <div className="text-amber-300 font-bold">
              {learnedSeparablesCount} / {totalSeparables} <span className="text-sm font-normal">aprendidos</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
