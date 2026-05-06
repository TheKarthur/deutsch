import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Verb } from '../data/verbs';
import { useSessionStats } from '../hooks/useSessionStats';
import { Check, X, ArrowRight } from 'lucide-react';

interface AuxiliaryModeProps {
  verb: Verb;
  onCorrect: () => void;
  onIncorrect: () => void;
}

export function AuxiliaryMode({ verb, onCorrect, onIncorrect }: AuxiliaryModeProps) {
  const [selected, setSelected] = useState<'haben' | 'sein' | null>(null);
  const [isAnswering, setIsAnswering] = useState(false);
  const { getTodayStats } = useSessionStats();
  
  const stats = getTodayStats();
  const correctCount = stats?.correct || 0;
  const totalCount = stats?.studied || 0;

  useEffect(() => {
    setSelected(null);
    setIsAnswering(false);
  }, [verb.id]);

  const playSuccess = () => {
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(1318.51, audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.5);
  };

  const handleSelect = (choice: 'haben' | 'sein') => {
    if (isAnswering) return;
    
    setSelected(choice);
    setIsAnswering(true);
    
    const isCorrect = choice === verb.auxiliary;
    
    if (isCorrect) {
      playSuccess();
    }

    setTimeout(() => {
      if (isCorrect) {
        onCorrect();
      } else {
        onIncorrect();
      }
    }, isCorrect ? 1500 : 3500); // Wait longer if wrong so they can read the rule
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAnswering) return;
      if (e.key === '1') handleSelect('haben');
      if (e.key === '2') handleSelect('sein');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswering, verb.id]);

  const isCorrect = selected === verb.auxiliary;
  const showFeedback = selected !== null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="w-full max-w-lg mx-auto flex flex-col items-center"
    >
      <div className="w-full glassmorphism rounded-2xl p-6 sm:p-8 relative">
        <div className="absolute top-4 left-4">
          <span className="px-2 py-1 bg-white/5 text-slate-300 text-[10px] sm:text-xs font-bold rounded-md">
            Sessão: {correctCount}/{totalCount} corretos
          </span>
        </div>
        <div className="absolute top-4 right-4 flex gap-2">
          <span className="px-2 py-1 bg-white/10 text-white text-[10px] font-bold rounded-md flex items-center">
            {verb.level}
          </span>
        </div>

        <div className="mt-8 text-center mb-10">
          <h2 className="text-xl sm:text-2xl text-slate-300 font-medium mb-4">O Perfekt de <strong className="text-white">'{verb.infinitive}'</strong> usa...</h2>
          <div className="text-3xl sm:text-4xl font-extrabold text-orange-400 mb-2">
            ... {verb.partizipII}?
          </div>
          <p className="text-slate-400 text-sm mt-2">{verb.translation}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <motion.button
            whileHover={!isAnswering ? { scale: 1.02 } : {}}
            whileTap={!isAnswering ? { scale: 0.95 } : {}}
            onClick={() => handleSelect('haben')}
            disabled={isAnswering}
            className={`relative py-6 rounded-2xl border-2 transition-all font-bold text-xl sm:text-2xl touch-manipulation ${
              showFeedback 
                ? (verb.auxiliary === 'haben' 
                    ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]' // correct answer is haben
                    : selected === 'haben' 
                      ? 'bg-red-500/20 border-red-500 text-red-300' // wrong answer selected
                      : 'bg-white/5 border-white/5 text-slate-500 opacity-50') // wasn't selected
                : 'bg-blue-900/30 border-blue-500/30 text-blue-200 hover:bg-blue-800/40 hover:border-blue-400'
            }`}
          >
            <span className="absolute top-2 left-2 text-[10px] text-white/40 font-normal">Atalho: 1</span>
            haben
          </motion.button>

          <motion.button
            whileHover={!isAnswering ? { scale: 1.02 } : {}}
            whileTap={!isAnswering ? { scale: 0.95 } : {}}
            onClick={() => handleSelect('sein')}
            disabled={isAnswering}
            className={`relative py-6 rounded-2xl border-2 transition-all font-bold text-xl sm:text-2xl touch-manipulation ${
              showFeedback 
                ? (verb.auxiliary === 'sein' 
                    ? 'bg-green-600 border-green-400 text-white shadow-[0_0_20px_rgba(22,163,74,0.4)]'
                    : selected === 'sein' 
                      ? 'bg-red-500/20 border-red-500 text-red-300'
                      : 'bg-white/5 border-white/5 text-slate-500 opacity-50')
                : 'bg-green-900/30 border-green-500/30 text-green-200 hover:bg-green-800/40 hover:border-green-400'
            }`}
          >
            <span className="absolute top-2 left-2 text-[10px] text-white/40 font-normal">Atalho: 2</span>
            sein
          </motion.button>
        </div>

        <AnimatePresence>
          {showFeedback && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: 'auto', marginTop: 24 }}
              className="text-center"
            >
              {isCorrect ? (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 text-green-300">
                  <div className="flex justify-center items-center gap-2 mb-2 font-bold">
                    <Check size={20} /> Correto!
                  </div>
                  <p className="italic text-sm">"{(verb.isSeparable && verb.separableExample) ? verb.separableExample.replace(/\[|\]/g, '') : verb.example.replace(/\[|\]/g, '')}"</p>
                </div>
              ) : (
                <motion.div 
                  initial={{ x: -10 }}
                  animate={{ x: [0, -10, 10, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-red-300 text-sm text-left"
                >
                  <div className="flex items-center gap-2 mb-2 font-bold text-base justify-center">
                    <X size={20} /> Incorreto
                  </div>
                  {verb.auxiliary === 'sein' ? (
                    <p>
                      <strong>Regra do SEIN:</strong> Verbos que indicam <strong>movimento de um lugar para outro</strong> (gehen, fahren, fliegen, kommen) ou <strong>mudança de estado</strong> (werden, sterben, aufwachen), além de exceções como <i>sein, bleiben, passieren</i>.
                    </p>
                  ) : (
                    <p>
                      <strong>Regra do HABEN:</strong> A grande maioria dos verbos usa <i>haben</i>, incluindo todos os verbos <strong>transitivos</strong> (que aceitam objeto direto), reflexivos e modais.
                    </p>
                  )}
                </motion.div>
              )}
              
              {!isCorrect && (
                <button 
                  onClick={() => onIncorrect()} 
                  className="mt-4 flex items-center justify-center gap-2 w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white transition-colors"
                >
                  Continuar <ArrowRight size={18} />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
